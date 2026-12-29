import {
  ArrowRight,
  MapPin,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { CategoryIcon, StatusBadge } from "@/components/issues/issue-badges";
import { buttonStyles } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/feedback";
import { formatNumber, timeAgo } from "@/lib/format";
import type { AuthUser, Issue } from "@/lib/types";

export function HomeHero({
  user,
  recentIssues,
  recentLoading,
  totalCount,
  resolvedCount,
  openCount,
  progress,
  statsLoading,
}: {
  user: AuthUser | null;
  recentIssues: Issue[];
  recentLoading: boolean;
  totalCount: number;
  resolvedCount: number;
  openCount: number;
  progress: number;
  statsLoading: boolean;
}) {
  return (
    <section className="relative overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,#d8e9df_0,transparent_38%),radial-gradient(circle_at_10%_80%,#f6e2bf_0,transparent_35%)] dark:bg-[radial-gradient(circle_at_80%_10%,#123a2f_0,transparent_38%),radial-gradient(circle_at_10%_80%,#3a2d16_0,transparent_35%)]" />
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 md:py-14 lg:py-20 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface/70 px-3 py-1 text-[1rem] font-semibold text-brand shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Community-powered civic action
          </div>

          <h1 className="mt-6 max-w-md text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-ink">
            See it. Report it.{" "}
            <span className="relative whitespace-nowrap text-brand">
              Fix it.
              <svg
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-accent sm:-bottom-2 sm:h-3"
                viewBox="0 0 200 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C45 3 96 2 198 7"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="pt-10 text-lg md:text-xl leading-relaxed dark:text-slate-300/90">
            CivicPulse turns everyday neighborhood problems into visible,
            trackable work. Report a pothole, a dark street or a blocked drain
            — then watch the progress happen in public.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            {user ? (
              <Link
                href={user.role === "CITIZEN" ? "/dashboard/report" : "/dashboard"}
                className={buttonStyles({ size: "lg" })}
              >
                {user.role === "CITIZEN" ? "Report an issue" : "Open dashboard"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <Link href="/register" className={buttonStyles({ size: "lg" })}>
                Report your first issue
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <Link
              href="/issues"
              className={buttonStyles({ variant: "outline", size: "lg" })}
            >
              Browse the map
            </Link>
          </div>

          <div className="mt-10 grid w-full grid-cols-3 divide-x divide-line/80 rounded-2xl border border-line bg-surface/65 p-1 shadow-sm backdrop-blur lg:max-w-xl">
            <HeroStat label="Issues shared" value={totalCount} loading={statsLoading} />
            <HeroStat label="Open now" value={openCount} loading={statsLoading} />
            <HeroStat label="Resolved" value={resolvedCount} loading={statsLoading} />
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="absolute -inset-2 -z-10 rounded-4xl border border-brand/10 bg-brand/5 drop-shadow sm:-inset-4" />
          <div className="overflow-hidden rounded-[22px] border border-line bg-surface shadow-2xl shadow-black/20 sm:rounded-[28px]">
            <div className="flex items-center justify-between border-b border-line bg-surface-muted px-4 py-3 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-600 dark:text-slate-300/80">
                  Live community pulse
                </p>
                {/* <p className="mt-1 truncate text-sm font-semibold text-ink">
                  This neighborhood, right now
                </p> */}
              </div>
              <span className="ml-3 flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 sm:px-2.5 sm:py-1 sm:text-[11px]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Live
              </span>
            </div>

            <div className="grid grid-cols-2 gap-px border-b border-line bg-line">
              <HeroMetric label="Reports" value={totalCount} />
              <HeroMetric label="Resolved" value={resolvedCount} accent />
            </div>

            <div className="px-4 pt-3 sm:px-5">
              <div className="flex items-center justify-between text-[0.85rem] text-stone-600 dark:text-slate-300/80">
                <span className="font-semibold text-stone-600">Resolution rate</span>
                <span className="font-bold text-brand">{progress}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-100">
                <div
                  className="h-full rounded-full bg-brand transition-all duration-700"
                  style={{ width: `${Math.max(progress, 2)}%` }}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-1 px-2 pb-2 sm:px-3 sm:pb-3">
              {recentLoading ? (
                [0, 1, 2].map((item) => (
                  <div key={item} className="flex items-center gap-3 p-2">
                    <Skeleton className="h-9 w-9 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3 w-3/4" />
                      <Skeleton className="h-2.5 w-1/2" />
                    </div>
                  </div>
                ))
              ) : recentIssues.length > 0 ? (
                recentIssues.slice(0, 4).map((issue) => (
                  <Link
                    key={issue.id}
                    href={`/issues/${issue.id}`}
                    className="flex min-w-0 items-center gap-2.5 rounded-xl p-2 transition hover:bg-stone-50 sm:gap-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                      <CategoryIcon category={issue.category} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">
                        {issue.title}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 truncate text-[0.8rem] text-stone-700 dark:text-slate-300">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">{issue.location}</span>
                        <span className="hidden xs:inline">·</span>
                        <span className="hidden xs:inline">{timeAgo(issue.createdAt)}</span>
                      </span>
                    </span>
                    <span className="shrink-0">
                      <StatusBadge status={issue.status} />
                    </span>
                  </Link>
                ))
              ) : (
                <div className="rounded-xl bg-stone-50 px-3 py-5 text-center text-[0.9rem] text-stone-700 dark:text-slate-300/80 sm:px-4 sm:py-6">
                  No reports yet. Be the first to put your neighborhood on the map.
                </div>
              )}
            </div>

            <div className="border-t border-line bg-surface-muted px-4 py-2.5 sm:px-5 sm:py-3">
              <Link
                href="/issues"
                className="flex items-center justify-between text-xs font-bold text-brand hover:text-brand-dark"
              >
                See every issue
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({ label, value, loading }: { label: string; value: number; loading: boolean }) {
  return (
    <div className="px-2 py-2.5 text-center sm:px-3 sm:py-3">
      <div className="text-xl font-bold tracking-tight text-ink">
        {loading ? <Skeleton className="mx-auto h-5 w-8 sm:h-6 sm:w-10" /> : formatNumber(value)}
      </div>
      <p className="mt-0.5 text-sm font-semibold uppercase tracking-wider text-stone-700 dark:text-slate-300">
        {label}
      </p>
    </div>
  );
}

function HeroMetric({ label, value, accent = false }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="bg-surface px-4 py-3 sm:px-5">
      <p className="text-[0.8rem] font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-300/80">
        {label}
      </p>
      <p className={`mt-0.5 text-2xl font-bold tracking-tight ${accent ? "text-brand" : ""}`}>
        {formatNumber(value)}
      </p>
    </div>
  );
}
