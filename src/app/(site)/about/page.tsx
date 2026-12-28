import {
  ArrowRight,
  Compass,
  Handshake,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

const principles = [
  {
    icon: ShieldCheck,
    title: "Open by default",
    text: "Status changes belong in public view, not hidden in an inbox.",
  },
  {
    icon: Compass,
    title: "Clear next steps",
    text: "Every report should show who owns it and what happens next.",
  },
  {
    icon: Handshake,
    title: "Built together",
    text: "Residents, staff and field teams work from the same record.",
  },
];

const audiences = [
  {
    label: "Residents",
    text: "Report once, then follow the outcome without chasing updates.",
  },
  {
    label: "Administrators",
    text: "Triage, assign and measure work with a shared operational view.",
  },
  {
    label: "Field teams",
    text: "Arrive with location, context and a clear status to maintain.",
  },
  {
    label: "Neighborhoods",
    text: "See local needs and progress in one public, trustworthy place.",
  },
  {
    label: "Community groups",
    text: "Bring shared neighborhood concerns together and keep residents informed.",
  },
  {
    label: "Civic leaders",
    text: "Use service trends to prioritize local needs and communicate progress.",
  },
];

const steps = [
  ["01", "See it", "Notice what needs attention in your area."],
  ["02", "Share it", "Add the details once, with location and photo."],
  ["03", "Resolve it", "Watch the status move to a public outcome."],
];

export const metadata = {
  title: "About",
  description:
    "Learn why CivicPulse exists, who it serves and how it helps neighborhoods move from report to resolution.",
};

export default function AboutPage() {
  return (
    <main className="flex-1 overflow-x-hidden">
      {/* About CivicPulse */}
      <section className="relative overflow-x-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,#d8e9df_0,transparent_38%),radial-gradient(circle_at_10%_80%,#f6e2bf_0,transparent_35%)] dark:bg-[radial-gradient(circle_at_80%_10%,#123a2f_0,transparent_38%),radial-gradient(circle_at_10%_80%,#3a2d16_0,transparent_35%)]" />
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 md:py-14 lg:py-20 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface/70 px-3 py-1 text-[1rem] font-semibold text-brand shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              About CivicPulse
            </div>

            <h1 className="mt-6 max-w-lg text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-ink">
              A{" "}
              <span className="whitespace-nowrap text-brand">shared record</span>{" "}
              for the places we live.
            </h1>

            <p className="pt-8 text-lg md:text-xl leading-relaxed dark:text-slate-300/90">
              CivicPulse turns a scattered local complaint into a visible,
              accountable process — from the first report to the final update.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link href="/issues" className={buttonStyles({ size: "lg" })}>
                Browse issues
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#story"
                className={buttonStyles({ variant: "outline", size: "lg" })}
              >
                Read our story
              </Link>
            </div>
          </div>

          <div className="grid gap-5">
            {steps.map(([number, title, text], index) => (
              <div
                key={number}
                className="flex gap-5 rounded-2xl border border-line bg-surface p-5 shadow-sm"
              >
                <div className="flex flex-col items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-solid text-lg font-bold text-white">
                    {number}
                  </span>
                  {index <= steps.length - 1 ? (
                    <span className="mt-2 h-full w-px bg-line" />
                  ) : null}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ink">{title}</h3>
                  <p className="mt-1 text-[1.05rem] text-slate-700 dark:text-slate-300/90">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our story */}
      <section id="story" className="border-y border-line bg-surface/50">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:gap-16 px-4 py-10 md:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Our story
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink">
              Local problems deserve a public answer.
            </h2>
            <div className="mt-5 w-full lg:max-w-2xl space-y-5 text-[1.1rem] leading-relaxed tracking-wide text-stone-700 dark:text-slate-300/90">
              <p>
                A broken streetlight or damaged pavement is easy to notice. The
                hard part is finding out who can fix it, passing on the right
                details and knowing whether anything happened.
              </p>
              <p>
                CivicPulse was built to remove that uncertainty. Each report
                carries a place, a category and a timeline. Residents can see
                progress, administrators can prioritise real needs and field
                teams can act with context.
              </p>
              <p>
                The result is not just a ticket system. It is a shared civic
                record that makes everyday improvements easier to request and
                harder to forget.
              </p>
            </div>
          </div>

          <aside>
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
              <p className="text-2xl font-semibold leading-snug tracking-wide text-ink">
                “A report should never disappear into a black hole.”
              </p>
              <div className="mt-6 h-px w-16 bg-accent-strong" />
              <p className="mt-3 text-sm font-bold uppercase tracking-widest text-brand">
                The idea behind CivicPulse
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Our principles */}
      <section
        id="principles"
        className="bg-surface-muted/60"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-brand">
                Our principles
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
                Designed for trust.
              </h2>
            </div>
            <p className="text-[1.1rem] text-stone-700 dark:text-slate-300/90 lg:max-w-sm">
              Three commitments guide every feature we add to the platform.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((item, index) => (
              <article
                key={item.title}
                className="group rounded-2xl border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand-solid group-hover:text-white">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="font-bold tracking-widest text-brand">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-[1.05rem] text-stone-700 dark:text-slate-300/90">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who it serves */}
      <section id="audience" className="border-y border-line bg-paper">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand">
            <Users className="h-4 w-4" />
            Who it serves
          </div>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-wide text-ink">
            Built for everyone in the loop
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience) => (
              <div
                key={audience.label}
                className="rounded-2xl border-l-4 bg-surface-muted p-5 shadow-sm transition-colors hover:border-l-brand"
              >
                <p className="text-xl font-bold text-ink">{audience.label}</p>
                <p className="mt-3 text-[1.05rem] text-stone-700 dark:text-slate-300/90">
                  {audience.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
        <div className="overflow-hidden rounded-[28px] bg-brand-solid px-6 py-10 text-white shadow-lg shadow-brand/20 sm:px-10 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/80">
                <ShieldCheck className="h-4 w-4" />
                One shared civic record
              </div>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.035em]">
                See what a shared record looks like.
              </h2>
              <p className="mt-2 max-w-xl text-[1.05rem] text-white/90">
                Explore current public reports in your neighborhood.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link
                href="/issues"
                className={buttonStyles({ variant: "secondary", size: "lg" })}
              >
                Browse issues
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#principles"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                  className:
                    "border-white/20 bg-white/10 text-white hover:border-white/30 hover:bg-white/15",
                })}
              >
                Our principles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
