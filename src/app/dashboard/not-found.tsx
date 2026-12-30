import { ArrowLeft, Compass, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

export default function DashboardNotFound() {
  return (
    <section className="mx-auto flex min-h-[min(32rem,70dvh)] max-w-3xl items-center justify-center">
      <div className="w-full rounded-3xl border border-line bg-surface p-6 text-center shadow-sm sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand ring-1 ring-inset ring-brand/15">
          <Compass className="h-7 w-7" />
        </span>
        <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-brand">
          404 · Dashboard page not found
        </p>
        <h2 className="mx-auto mt-3 max-w-xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          This workspace page doesn&apos;t exist.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-stone-600 dark:text-slate-300/90">
          The address may be incorrect, or this page may have moved. Return to
          your dashboard and continue from there.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className={buttonStyles({
              size: "md",
              className: "w-full sm:w-auto",
            })}
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard overview
          </Link>
          <Link
            href="/issues"
            className={buttonStyles({
              variant: "outline",
              size: "md",
              className: "w-full sm:w-auto",
            })}
          >
            <ArrowLeft className="h-4 w-4" />
            Browse public issues
          </Link>
        </div>
      </div>
    </section>
  );
}
