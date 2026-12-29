import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const highlights = [
  "Report an issue in under a minute",
  "Follow a public status timeline",
  "See field teams close the loop",
];

export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-brand-solid p-10 text-white lg:flex lg:flex-col lg:justify-evenly xl:p-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.16),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(240,178,74,0.24),transparent_40%)]" />
        <div className="relative">
          <Logo className="text-white [&_span:last-child]:text-white" />
          <div className="mt-10 max-w-md">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/80 dark:text-white/90">
              <ShieldCheck className="h-3.5 w-3.5" />
              One shared civic record
            </div>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.04em]">
              A clearer way to fix what matters.
            </h2>
            <p className="mt-4 text-[1.1rem] leading-6 text-white/90">
              CivicPulse connects the people who notice a problem with the
              people who can solve it.
            </p>
            <ul className="mt-8 grid gap-3">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[1rem] text-white/85"
                >
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <MapPin className="h-5 w-5 text-accent" />
            </span>
            <div>
              <p className="text-[1.05rem] font-semibold">
                “The streetlight was fixed in four days.”
              </p>
              <p className="text-[0.9rem] leading-5 text-white/80">
                Every report has a public timeline, an owner and a timestamp. No
                black holes.
              </p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex flex-col bg-paper">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <Logo className="lg:hidden" />
            <Link
              href="/"
              className="hidden lg:inline-flex items-center gap-1.5 text-sm font-semibold text-stone-700 transition hover:text-brand"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
          </div>
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center px-4 pb-12">
          <div className="w-full max-w-105">
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-ink">
              {title}
            </h1>
            <p className="mt-3 text-[1.05rem] dark:text-white/80">
              {description}
            </p>
            <div className="mt-7">{children}</div>
            {footer ? (
              <div className="mt-5 border-t border-line pt-5">{footer}</div>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
