import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { LEGAL_PAGES } from "@/lib/legal";

export async function SiteFooter() {
  "use cache";
  cacheLife("max");

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface-muted">
      <div className="mx-auto w-full max-w-7xl grid lg:grid-cols-5 gap-10 px-4 py-12">
        {/* Footer Logo and Description */}
        <div className="lg:col-span-2 text-center lg:text-left">
          <Logo />
          <p className="mt-4 max-w-lg mx-auto text-[0.95rem] text-slate-700 dark:text-slate-300/90">
            A shared map of the things that need fixing in our neighborhoods —
            reported by residents, resolved in public.
          </p>
        </div>

        {/* Footer Navigation */}
        <div className="lg:col-span-3 grid grid-cols-2 gap-10 md:grid-cols-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-slate-700 dark:text-slate-300">
              Explore
            </p>
            <ul className="mt-4 grid gap-2.5 text-[0.95rem] text-slate-700 dark:text-slate-300/90">
              <li>
                <Link className="hover:text-brand" href="/issues">
                  Browse issues
                </Link>
              </li>
              <li>
                <Link className="hover:text-brand" href="/#how-it-works">
                  How it works
                </Link>
              </li>
              <li>
                <Link className="hover:text-brand" href="/register">
                  Create an account
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-slate-700 dark:text-slate-300">
              For teams
            </p>
            <ul className="mt-4 grid gap-2.5 text-[0.9rem] text-slate-700 dark:text-slate-300/90">
              <li>
                <Link className="hover:text-brand" href="/dashboard">
                  Staff dashboard
                </Link>
              </li>
              <li>
                <Link className="hover:text-brand" href="/login">
                  Personnel login
                </Link>
              </li>
              <li>
                <Link className="hover:text-brand" href="/login">
                  Admin login
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-slate-700 dark:text-slate-300">
              Legal
            </p>
            <ul className="mt-4 grid gap-2.5 text-[0.9rem] text-slate-700 dark:text-slate-300/90">
              {LEGAL_PAGES.map((page) => (
                <li key={page.href}>
                  <Link className="hover:text-brand" href={page.href}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Copyright */}
      <div className="mx-auto flex w-full max-w-7xl border-t border-line/70 flex-col gap-2 px-4 py-5 text-[0.9rem] text-slate-600 dark:text-slate-300/80 sm:flex-row sm:items-center sm:justify-between text-center lg:text-left">
        <p>
          &copy; {currentYear} CivicPulse. Built for better neighborhoods.
        </p>
        <p>Report responsibly. Resolve together.</p>
      </div>
    </footer>
  );
}
