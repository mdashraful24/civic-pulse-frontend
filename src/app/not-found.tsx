import { ArrowRight, Compass, Home, ListFilter } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonStyles } from "@/components/ui/button";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-paper px-4 py-5 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_12%,#d8e9df_0,transparent_34%),radial-gradient(circle_at_12%_84%,#f6e2bf_0,transparent_34%)] dark:bg-[radial-gradient(circle_at_78%_12%,#123a2f_0,transparent_34%),radial-gradient(circle_at_12%_84%,#3a2d16_0,transparent_34%)]" />

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Logo />
        <ThemeToggle />
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-12 sm:py-16">
        <div className="relative w-full overflow-hidden rounded-3xl border border-line bg-surface/85 px-5 py-10 text-center shadow-xl shadow-ink/5 backdrop-blur sm:px-10 sm:py-14 lg:px-16">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand ring-1 ring-inset ring-brand/15">
            <Compass className="h-8 w-8" />
          </span>

          <p className="mt-6 text-lg font-bold uppercase tracking-[0.18em] text-brand">
            404 · Off the map
          </p>
          <h1 className="my-3 text-3xl font-semibold tracking-[-0.03em] text-ink">
            This page isn&apos;t part of the neighborhood.
          </h1>
          <p className="text-lg dark:text-slate-300/90 sm:leading-8">
            The link may be old, mistyped, or the issue may have moved. Let&apos;s
            get you back to a useful place.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className={buttonStyles({
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              <Home className="h-4 w-4" />
              Go home
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/issues"
              className={buttonStyles({
                variant: "outline",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              <ListFilter className="h-4 w-4" />
              Browse issues
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
