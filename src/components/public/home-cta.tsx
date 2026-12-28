import { ClipboardList, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import type { AuthUser } from "@/lib/types";

export function HomeCta({ user }: { user: AuthUser | null }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
      <div className="overflow-hidden rounded-[28px] bg-brand-solid px-6 py-10 text-white shadow-lg shadow-brand/20 sm:px-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/80">
              <ShieldCheck className="h-4 w-4" />
              One shared civic record
            </div>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.035em]">
              Your street. Your report. Your progress.
            </h2>
            <p className="mt-2 max-w-xl text-[1.05rem] text-white/90">
              Join residents, administrators and field teams using one simple loop to make public spaces better.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            {user ? (
              <Link href="/dashboard" className={buttonStyles({ variant: "secondary", size: "lg" })}>
                <Users className="h-4 w-4" />
                Open dashboard
              </Link>
            ) : (
              <Link href="/register" className={buttonStyles({ variant: "secondary", size: "lg" })}>
                <ClipboardList className="h-4 w-4" />
                Create an account
              </Link>
            )}
            <Link
              href="/issues"
              className={buttonStyles({
                variant: "outline",
                size: "lg",
                className: "border-white/20 bg-white/10 text-white hover:border-white/30 hover:bg-white/15",
              })}
            >
              Browse issues
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
