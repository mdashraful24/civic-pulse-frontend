import {
  ArrowRight,
  ClipboardList,
  LayoutDashboard,
  Sparkles,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

const serviceGroups = [
  {
    id: "residents",
    icon: ClipboardList,
    label: "Residents",
    title: "Report without friction.",
    text: "Submit the essentials in a short form: what you saw, where it is and a photo if you have one. Then follow the same report from pending to resolved.",
    points: [
      "Guided categories",
      "Public status timeline",
      "Searchable history",
    ],
  },
  {
    id: "administrators",
    icon: LayoutDashboard,
    label: "Administrators",
    title: "Triage with confidence.",
    text: "Keep the public record accurate, review incoming reports and assign owners from one operational dashboard. Analytics show where demand is growing.",
    points: ["Moderation queue", "Assignment controls", "Category analytics"],
  },
  {
    id: "field",
    icon: Wrench,
    label: "Field teams",
    title: "Act with the right context.",
    text: "Assigned work arrives with location, notes and priority. Status updates and resolution notes keep everyone aligned without extra meetings.",
    points: ["Assigned worklist", "Location context", "AI-assisted updates"],
  },
];

const loop = [
  ["Capture", "A resident submits the issue with place and photo."],
  ["Review", "An administrator verifies and categorises it."],
  ["Resolve", "A field team updates the work and outcome."],
  ["Publish", "The public record shows the final status."],
];

export const metadata = {
  title: "Services",
  description:
    "Explore the reporting, moderation and coordination services available in CivicPulse.",
};

export default function ServicesPage() {
  return (
    <main className="flex-1 overflow-x-hidden">
      {/* Services Overview */}
      <section className="relative overflow-x-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,#d8e9df_0,transparent_38%),radial-gradient(circle_at_10%_80%,#f6e2bf_0,transparent_35%)] dark:bg-[radial-gradient(circle_at_80%_10%,#123a2f_0,transparent_38%),radial-gradient(circle_at_10%_80%,#3a2d16_0,transparent_35%)]" />
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-10 md:py-14 lg:py-20 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface/70 px-3 py-1 text-[1rem] font-semibold text-brand shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              One connected workflow
            </div>
            <h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-ink md:text-6xl">
              Everything needed to run a{" "}
              <span className="text-brand">clear civic workflow.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-700 dark:text-slate-300/90 md:text-xl">
              Reporting, triage, assignment and public updates live together —
              so every issue has an owner, a visible status and a recorded
              outcome.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className={buttonStyles({ size: "lg" })}>
                Start reporting
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/issues"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                })}
              >
                View public reports
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] bg-surface p-5 text-ink shadow-2xl shadow-black/20 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                  A report, at a glance
                </p>
                <h2 className="mt-2 text-xl font-bold">
                  One issue. A clear path.
                </h2>
              </div>
              <span className="shrink-0 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-bold text-brand">
                Public record
              </span>
            </div>
            <div className="mt-4 grid gap-3">
              {loop.map(([title, text], index) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-2xl bg-surface-muted p-4"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold ${
                      index === 0
                        ? "bg-brand-solid text-white"
                        : "bg-brand-soft text-brand"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-xl font-semibold text-ink">{title}</p>
                    <p className="mt-1 text-[1.05rem] text-slate-700 dark:text-slate-300/90">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section id="service-details" className="bg-paper">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
          <div id="service-index" className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Built around the people doing the work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              A better view for every team.
            </h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-stone-700 dark:text-slate-300/90">
              Each person gets the tools and context they need, while every
              update stays connected to the same public record.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceGroups.map((group, index) => (
              <article
                key={group.id}
                id={group.id}
                className="scroll-mt-24 group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand transition group-hover:bg-brand-solid group-hover:text-white">
                    <group.icon className="h-5 w-5" />
                  </span>
                  <span className="font-bold tracking-widest text-brand">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-6 text-sm font-bold uppercase tracking-widest text-brand">
                  {group.label}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                  {group.title}
                </h3>
                <p className="mt-3 flex-1 text-[1.05rem] leading-relaxed text-stone-700 dark:text-slate-300/90">
                  {group.text}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full bg-surface-muted px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-slate-300/90"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="border-y border-line bg-surface-muted/60">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
          <div className="grid gap-4 md:grid-cols-[1fr_0.7fr] md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-brand">
                One shared system
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                Four steps. Nothing lost.
              </h2>
            </div>
            <p className="text-[1.05rem] leading-relaxed text-stone-700 dark:text-slate-300/90">
              The same report moves from neighborhood to resolution, keeping
              progress easy to follow at every stage.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loop.map(([title, text], index) => (
              <article
                key={title}
                className="group rounded-2xl border border-line bg-surface p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg hover:shadow-black/5 motion-reduce:transform-none motion-reduce:transition-none"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft font-bold text-brand transition-colors group-hover:bg-brand-solid group-hover:text-white motion-reduce:transition-none">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink transition-colors group-hover:text-brand motion-reduce:transition-none">
                  {title}
                </h3>
                <p className="mt-2 text-[1.05rem] leading-relaxed text-stone-700 dark:text-slate-300/90">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-surface-strong">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-line bg-surface px-6 py-8 shadow-sm sm:px-10">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-brand">
                Ready to get started?
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                Put the workflow to work.
              </h2>
              <p className="mt-2 text-[1.05rem] text-stone-700 dark:text-slate-300/90">
                Create an account and submit your first report in under a
                minute.
              </p>
            </div>
            <Link href="/register" className={buttonStyles({ size: "lg" })}>
              Create an account
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
