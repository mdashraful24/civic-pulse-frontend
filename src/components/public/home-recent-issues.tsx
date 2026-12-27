import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { IssueCard } from "@/components/issues/issue-card";
import { buttonStyles } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/feedback";
import type { AuthUser, Issue } from "@/lib/types";

export function HomeRecentIssues({
  issues,
  loading,
  user,
}: {
  issues: Issue[];
  loading: boolean;
  user: AuthUser | null;
}) {
  return (
    <section className="border-t border-line bg-surface-muted">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">Recently reported</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-ink">
              The pulse of the neighborhood.
            </h2>
          </div>
          <Link href="/issues" className={buttonStyles({ variant: "outline", size: "sm" })}>
            View all issues
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((item) => (
                <Skeleton key={item} className="h-90 rounded-2xl" />
              ))}
            </div>
          ) : issues.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {issues.slice(0, 6).map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line bg-surface/60 px-6 py-14 text-center">
              <p className="font-semibold text-ink">No issues have been reported yet.</p>
              <p className="mt-1 text-sm text-stone-500">Create the first report and start the map.</p>
              <Link
                href={user ? "/dashboard/report" : "/register"}
                className={buttonStyles({ className: "mt-5" })}
              >
                Report an issue
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
