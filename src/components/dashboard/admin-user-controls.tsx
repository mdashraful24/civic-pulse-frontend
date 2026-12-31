"use client";

import { Popover } from "@base-ui/react/popover";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import { CustomSelect } from "@/components/ui/custom-select";
import { Modal } from "@/components/ui/modal";
import { api, getApiErrorMessage } from "@/lib/api";
import { ROLE_OPTIONS } from "@/lib/constants";
import type { AdminUser, Role } from "@/lib/types";

type PendingAction = "delete" | "reset" | "sessions";

export function AdminUserControls({ user }: { user: AdminUser }) {
  const { user: currentUser } = useAuth();
  const queryClient = useQueryClient();
  const [role, setRole] = useState<Role>(user.role);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null,
  );
  const [temporaryPassword, setTemporaryPassword] = useState("");

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    void queryClient.invalidateQueries({ queryKey: ["admin-activity"] });
    void queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
  };

  const roleMutation = useMutation({
    mutationFn: (nextRole: Role) => api.admin.changeUserRole(user.id, nextRole),
    onSuccess: () => {
      toast.success(`${user.name} is now ${role.toLowerCase()}.`);
      invalidate();
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });

  const statusMutation = useMutation({
    mutationFn: (status: "ACTIVE" | "BLOCKED") =>
      api.admin.changeUserStatus(user.id, status),
    onSuccess: (_data, status) => {
      toast.success(
        status === "BLOCKED"
          ? `${user.name} was blocked.`
          : `${user.name} was unblocked.`,
      );
      invalidate();
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });

  const deleteMutation = useMutation({
    mutationFn: () => api.admin.deleteUser(user.id),
    onSuccess: () => {
      toast.success(`${user.name} was deleted.`);
      setPendingAction(null);
      invalidate();
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });

  const resetMutation = useMutation({
    mutationFn: () => api.admin.resetUserPassword(user.id),
    onSuccess: (result) => {
      setTemporaryPassword(result.temporaryPassword);
      toast.success("Temporary password generated.");
      invalidate();
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });

  const sessionsMutation = useMutation({
    mutationFn: () => api.admin.terminateUserSessions(user.id),
    onSuccess: () => {
      toast.success(`${user.name}'s sessions were terminated.`);
      setPendingAction(null);
      invalidate();
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });

  if (currentUser?.id === user.id) {
    return <span className="p-2 border border-emerald-500 rounded-lg text-[0.8rem] font-semibold bg-emerald-100 text-emerald-950 dark:bg-emerald-900">You</span>;
  }

  const busy =
    roleMutation.isPending ||
    statusMutation.isPending ||
    deleteMutation.isPending ||
    resetMutation.isPending ||
    sessionsMutation.isPending;

  return (
    <>
      <Popover.Root>
        <Popover.Trigger
          type="button"
          aria-label={`Account controls for ${user.name}`}
          className="flex h-9 w-10 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent p-0 transition hover:bg-stone-100 hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
        >
          <MoreHorizontal className="h-6 w-6" />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner
            align="end"
            sideOffset={8}
            collisionPadding={12}
            className="z-40"
          >
            <Popover.Popup className="w-60 space-y-3 rounded-xl border border-line bg-surface p-3 shadow-xl outline-none">
              <CustomSelect
                ariaLabel={`Role for ${user.name}`}
                value={role}
                onChange={(value) => setRole(value as Role)}
                options={ROLE_OPTIONS}
                disabled={busy}
              />
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                loading={roleMutation.isPending}
                disabled={role === user.role || busy}
                onClick={() => roleMutation.mutate(role)}
              >
                Save role
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                loading={statusMutation.isPending}
                disabled={busy}
                onClick={() =>
                  statusMutation.mutate(
                    user.status === "BLOCKED" ? "ACTIVE" : "BLOCKED",
                  )
                }
              >
                {user.status === "BLOCKED"
                  ? "Unblock account"
                  : "Block account"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                disabled={busy}
                onClick={() => {
                  setTemporaryPassword("");
                  setPendingAction("reset");
                }}
              >
                Reset password
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                disabled={busy}
                onClick={() => setPendingAction("sessions")}
              >
                Terminate sessions
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-red-600 hover:bg-red-50 hover:text-red-700"
                disabled={busy}
                onClick={() => setPendingAction("delete")}
              >
                Delete account
              </Button>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>

      <Modal
        open={pendingAction !== null}
        onClose={() => setPendingAction(null)}
        title={
          pendingAction === "delete"
            ? "Delete account"
            : pendingAction === "reset"
              ? "Reset password"
              : "Terminate sessions"
        }
        description={`This action applies to ${user.name}.`}
        size="sm"
        footer={
          pendingAction === "reset" && temporaryPassword ? (
            <Button onClick={() => setPendingAction(null)}>Done</Button>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPendingAction(null)}
                disabled={busy}
              >
                Cancel
              </Button>
              <Button
                variant={pendingAction === "delete" ? "danger" : "primary"}
                size="sm"
                loading={
                  pendingAction === "delete"
                    ? deleteMutation.isPending
                    : pendingAction === "reset"
                      ? resetMutation.isPending
                      : sessionsMutation.isPending
                }
                onClick={() => {
                  if (pendingAction === "delete") deleteMutation.mutate();
                  if (pendingAction === "reset") resetMutation.mutate();
                  if (pendingAction === "sessions") sessionsMutation.mutate();
                }}
              >
                Confirm
              </Button>
            </>
          )
        }
      >
        {pendingAction === "delete" ? (
          <p className="text-base leading-7 dark:text-slate-300">
            The account will be marked deleted and all active sessions revoked.
            This cannot be undone from this screen.
          </p>
        ) : null}
        {pendingAction === "sessions" ? (
          <p className="text-sm leading-6 dark:text-slate-300">
            The user will be signed out on every device and asked to sign in
            again.
          </p>
        ) : null}
        {pendingAction === "reset" ? (
          temporaryPassword ? (
            <div className="space-y-2">
              <p className="text-base dark:text-slate-300">
                Copy this temporary password now. It will not be shown again.
              </p>
              <code className="block break-all rounded-xl bg-stone-100 p-3 text-sm font-semibold text-ink">
                {temporaryPassword}
              </code>
            </div>
          ) : (
            <p className="text-base leading-7 dark:text-slate-300">
              A temporary password will replace the current one and sign the
              user out everywhere.
            </p>
          )
        ) : null}
      </Modal>
    </>
  );
}
