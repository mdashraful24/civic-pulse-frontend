"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  Camera,
  ClipboardList,
  FilePenLine,
  Lock,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { RoleGate } from "@/components/dashboard/auth-guard";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  CategoryTile,
  PriorityBadge,
  StatusBadge,
} from "@/components/issues/issue-badges";
import { IssueForm } from "@/components/issues/issue-form";
import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import { CustomSelect } from "@/components/ui/custom-select";
import { EmptyState, Skeleton } from "@/components/ui/feedback";
import { FormField, Input } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { Pagination } from "@/components/ui/pagination";
import { PhotoPreviewDialog } from "@/components/ui/photo-preview-dialog";
import { api, getApiErrorMessage } from "@/lib/api";
import {
  IMAGE_ACCEPT,
  ISSUE_SORT_OPTIONS,
  STATUS_OPTIONS,
} from "@/lib/constants";
import { formatDate, timeAgo } from "@/lib/format";
import { useDebouncedValue, useObjectUrl } from "@/lib/hooks";
import { cachePolicy, invalidateIssueCaches } from "@/lib/query-cache";
import type { Issue, IssueSort, IssueStatus } from "@/lib/types";
import { validateImageFile } from "@/lib/validation";

const PAGE_SIZE = 6;

export function MyIssuesPage() {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<IssueStatus | "">("");
  const [sort, setSort] = useState<IssueSort>("newest");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Issue | null>(null);
  const [deleting, setDeleting] = useState<Issue | null>(null);
  const [photoIssue, setPhotoIssue] = useState<Issue | null>(null);
  const [pendingPhoto, setPendingPhoto] = useState<{
    issue: Issue;
    file: File;
  } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const debouncedSearch = useDebouncedValue(search);

  const query = useQuery({
    queryKey: ["my-issues", { debouncedSearch, status, sort, page }],
    queryFn: () =>
      api.issues.mine({
        search: debouncedSearch || undefined,
        status: status || undefined,
        page,
        limit: PAGE_SIZE,
        sort,
      }),
    placeholderData: keepPreviousData,
    ...cachePolicy.list,
  });

  const deleteMutation = useMutation({
    mutationFn: (issue: Issue) => api.issues.remove(issue.id),
    onSuccess: () => {
      toast.success("Issue deleted.");
      setDeleting(null);
      invalidateIssueCaches(queryClient);
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });

  const issues = query.data?.items ?? [];
  const meta = query.data?.meta;
  const photoPreview = useObjectUrl(pendingPhoto?.file ?? null);

  const invalidate = () => {
    invalidateIssueCaches(queryClient);
  };

  const handlePhoto = (file: File | null) => {
    if (!file || !photoIssue) return;
    const message = validateImageFile(file);
    if (message) {
      setPhotoIssue(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      toast.error(message);
      return;
    }
    setPendingPhoto({ issue: photoIssue, file });
    setPhotoIssue(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const uploadPhoto = async () => {
    if (!pendingPhoto) return;
    setBusyId(pendingPhoto.issue.id);
    try {
      await api.issues.updateImage(pendingPhoto.issue.id, pendingPhoto.file);
      toast.success("Issue photo updated.");
      invalidate();
      setPendingPhoto(null);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setBusyId(null);
    }
  };

  const cancelPhoto = () => {
    if (busyId) return;
    setPendingPhoto(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <RoleGate allow={["CITIZEN"]}>
      <div className="mx-auto w-full">
        <PageHeader
          eyebrow="My reports"
          title="Everything you’ve flagged."
          description="Follow each report’s status, edit it while it is still pending, or attach a better photo."
          actions={
            <Link
              href="/dashboard/report"
              className={buttonStyles({ size: "sm" })}
            >
              <Plus className="h-4 w-4" />
              New report
            </Link>
          }
        />

        <div className="mb-5 rounded-2xl border border-line bg-surface p-4 shadow-sm">
          <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr_1fr]">
            <FormField label="Search my issues">
              <Input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Title, description or location…"
                maxLength={120}
              />
            </FormField>
            <FormField label="Status">
              <CustomSelect
                value={status}
                onChange={(value) => {
                  setStatus(value as IssueStatus | "");
                  setPage(1);
                }}
                placeholder="Any status"
                options={STATUS_OPTIONS}
              />
            </FormField>
            <FormField label="Sort">
              <CustomSelect<IssueSort>
                value={sort}
                onChange={(value) => {
                  if (!value) return;
                  setSort(value);
                  setPage(1);
                }}
                options={ISSUE_SORT_OPTIONS}
              />
            </FormField>
          </div>
        </div>

        {query.isError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
            <p className="font-semibold">Your issues could not load.</p>
            <p className="mt-1">{getApiErrorMessage(query.error)}</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3 bg-surface"
              onClick={() => query.refetch()}
            >
              Try again
            </Button>
          </div>
        ) : query.isLoading ? (
          <div className="space-y-3">
            {[0, 1, 2, 3].map((item) => (
              <Skeleton key={item} className="h-28 rounded-2xl" />
            ))}
          </div>
        ) : issues.length > 0 ? (
          <>
            <div className="space-y-3">
              {issues.map((issue) => (
                <MyIssueRow
                  key={issue.id}
                  issue={issue}
                  busy={busyId === issue.id}
                  onEdit={() => setEditing(issue)}
                  onDelete={() => setDeleting(issue)}
                  onPhoto={() => {
                    setPhotoIssue(issue);
                    fileInputRef.current?.click();
                  }}
                />
              ))}
            </div>

            {meta ? (
              <Pagination
                page={meta.page}
                totalPages={meta.totalPages}
                total={meta.total}
                variant="compact"
                summaryLabel="report"
                onPageChange={setPage}
                className="mt-5"
              />
            ) : null}
          </>
        ) : (
          <EmptyState
            icon={<ClipboardList className="h-5 w-5" />}
            title={
              search || status
                ? "No reports match those filters"
                : "You haven’t reported anything yet"
            }
            description="When something needs attention in your neighborhood, put it on the map. It takes less than a minute."
            action={
              <Link
                href="/dashboard/report"
                className={buttonStyles({ size: "sm" })}
              >
                <Plus className="h-4 w-4" />
                Report an issue
              </Link>
            }
          />
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept={IMAGE_ACCEPT}
          className="hidden"
          onChange={(event) => handlePhoto(event.target.files?.[0] ?? null)}
        />

        <Modal
          open={Boolean(editing)}
          onClose={() => setEditing(null)}
          title="Edit your report"
          description="You can edit a report while it is still pending."
          size="lg"
        >
          {editing ? (
            <IssueForm
              mode="edit"
              initial={editing}
              onCancel={() => setEditing(null)}
              onSuccess={() => {
                setEditing(null);
                invalidate();
              }}
            />
          ) : null}
        </Modal>

        <Modal
          open={Boolean(deleting)}
          onClose={() => setDeleting(null)}
          title="Delete this report?"
          description="This cannot be undone. The public timeline and any attached photo will also be removed."
          size="md"
          footer={
            <Button
              variant="danger"
              size="sm"
              loading={deleteMutation.isPending}
              onClick={() => {
                if (deleting) deleteMutation.mutate(deleting);
              }}
              className="cursor-pointer"
            >
              Delete report
            </Button>
          }
        >
          {deleting ? (
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-base font-semibold text-ink">
                {deleting.title}
              </p>
              <p className="mt-1 text-[1rem] text-slate-700 dark:text-slate-300/90">
                {deleting.location} · {formatDate(deleting.createdAt)}
              </p>
            </div>
          ) : null}
        </Modal>

        <PhotoPreviewDialog
          open={Boolean(pendingPhoto)}
          title="Update issue photo"
          description={
            pendingPhoto
              ? `Preview the new photo for ${pendingPhoto.issue.title}.`
              : undefined
          }
          previewUrl={photoPreview}
          fileName={pendingPhoto?.file.name}
          uploading={Boolean(busyId)}
          onCancel={cancelPhoto}
          onUpload={() => void uploadPhoto()}
        />
      </div>
    </RoleGate>
  );
}

function MyIssueRow({
  issue,
  busy,
  onEdit,
  onDelete,
  onPhoto,
}: {
  issue: Issue;
  busy: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onPhoto: () => void;
}) {
  const editable = issue.status === "PENDING";

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex items-center gap-3 sm:block">
          <CategoryTile category={issue.category} className="h-11 w-11" />
          <div className="sm:hidden">
            <StatusBadge status={issue.status} />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/issues/${issue.id}?from=my-issues`}
              className="text-base font-semibold text-ink transition hover:text-brand"
            >
              {issue.title}
            </Link>
            <span className="hidden sm:inline-flex">
              <StatusBadge status={issue.status} />
            </span>
            <PriorityBadge priority={issue.priority} />
          </div>
          <p className="mt-1 text-base leading-7 text-slate-700 dark:text-slate-300/90">
            {issue.location} · reported {timeAgo(issue.createdAt)}
          </p>
          {!editable ? (
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Lock className="h-3 w-3" />
              Locked once work starts
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:justify-end">
          <Link
            href={`/issues/${issue.id}?from=my-issues`}
            className={buttonStyles({ variant: "outline", size: "sm" })}
          >
            View
          </Link>
          {editable ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={onEdit}
                className="cursor-pointer"
              >
                <FilePenLine className="h-3.5 w-3.5" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                loading={busy}
                onClick={onPhoto}
                className="cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                Photo
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-red-600 hover:bg-red-50 hover:text-red-500 hover:border-red-500 cursor-pointer"
                onClick={onDelete}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </Button>
            </>
          ) : (
            <Badge className="bg-slate-100 text-slate-500 ring-slate-200 py-2">
              {issue.assignee
                ? `Assigned to ${issue.assignee.name}`
                : "Awaiting action"}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
