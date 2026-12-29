import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

const channels = [
  {
    icon: Mail,
    label: "General",
    address: "hello@civicpulse.app",
    text: "Feedback, partnerships and questions about the platform.",
  },
  {
    icon: MessageCircle,
    label: "Support",
    address: "support@civicpulse.app",
    text: "Account help and questions about a specific report.",
  },
];

const topics = [
  [
    "I cannot sign in",
    "Include the email address you use and what you expected to happen.",
  ],
  [
    "A report looks wrong",
    "Send the issue ID and a short note about what needs correcting.",
  ],
  [
    "I found a security issue",
    "Use the security page instead so it can be handled privately.",
  ],
];

export const metadata = {
  title: "Contact",
  description:
    "Contact the CivicPulse team for general questions, support, security concerns or privacy requests.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 overflow-x-hidden">
      {/* Contact Section */}
      <section className="relative overflow-x-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,#d8e9df_0,transparent_38%),radial-gradient(circle_at_10%_80%,#f6e2bf_0,transparent_35%)] dark:bg-[radial-gradient(circle_at_80%_10%,#123a2f_0,transparent_38%),radial-gradient(circle_at_10%_80%,#3a2d16_0,transparent_35%)]" />
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 md:py-14 lg:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface/70 px-3 py-1 text-[1rem] font-semibold text-brand shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Contact us
            </div>
            <h1 className="mt-6 max-w-xl text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-ink">
              We are here to help keep the loop moving.
            </h1>
            <p className="pt-8 text-lg md:text-xl leading-relaxed text-stone-700 dark:text-slate-300/90">
              Choose the right channel below and we will route your question to
              the team best placed to answer it.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -bottom-5 -right-3 h-32 w-32 rounded-full bg-brand-soft" />
            <div className="relative rounded-3xl border border-line bg-surface p-7 shadow-xl shadow-ink/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-solid text-accent">
                <MapPin className="h-5 w-5" />
              </div>
              <p className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-ink">
                Serving neighborhoods everywhere.
              </p>
              <p className="mt-2 text-[1.05rem] leading-relaxed text-stone-700 dark:text-slate-300/90">
                CivicPulse is built for local issues in any community, with one
                shared public record for every report.
              </p>
              <div className="mt-6 h-2 rounded-full bg-[linear-gradient(90deg,var(--color-brand-solid)_0%,var(--color-brand-solid)_33%,var(--color-line)_33%,var(--color-line)_66%,var(--color-accent)_66%)]" />
            </div>
          </div>
        </div>
      </section>

      {/* Channels Section */}
      <section id="channels" className="bg-surface-strong text-ink">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 md:py-14 lg:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Direct channels
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink">
              Talk to a real team.
            </h2>
            <p className="mt-5 w-full lg:max-w-lg space-y-5 text-[1.1rem] leading-relaxed tracking-wide text-stone-700 dark:text-slate-300/90">
              We aim to acknowledge general and support enquiries within two
              business days. Security reports are reviewed as soon as they
              arrive.
            </p>
          </div>

          <div className="grid gap-4">
            {channels.map((channel) => (
              <a
                key={channel.address}
                href={`mailto:${channel.address}`}
                className="group flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-line bg-surface/70 p-6 transition hover:border-brand/30 hover:bg-surface"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-solid text-accent">
                    <channel.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/80">
                      {channel.label}
                    </p>
                    <p className="mt-2 text-xl font-semibold break-all">
                      {channel.address}
                    </p>
                    <p className="mt-1 max-w-md text-[1.05rem] leading-relaxed text-stone-700 dark:text-slate-300/90">
                      {channel.text}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-brand transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Before you write */}
      <section
        id="before-you-write"
        className="border-t border-line bg-surface-muted/60"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 md:py-14 lg:py-20 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Before you write
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink">
              Three questions we can answer faster.
            </h2>

            <div className="mt-8 grid gap-5.5">
              {topics.map(([title, text], index) => (
                <div
                  key={title}
                  className="flex gap-4 rounded-2xl border border-line bg-surface p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-solid font-bold text-accent">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-bold text-ink">{title}</p>
                    <p className="text-[1.05rem] leading-relaxed text-stone-700 dark:text-slate-300/90">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="grid gap-4">
            <div className="rounded-3xl border border-line bg-surface p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-solid text-accent">
                <Clock className="h-6 w-6" />
              </span>
              <p className="mt-5 text-lg font-semibold text-ink">
                Response times
              </p>
              <p className="mt-2 text-[1.05rem] leading-relaxed text-stone-700 dark:text-slate-300/90">
                General and support enquiries: two business days. Security
                reports: prioritised immediately.
              </p>
            </div>

            <div className="rounded-3xl bg-brand-soft p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-solid text-accent">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <p className="mt-5 text-lg font-semibold text-ink">
                Security and privacy
              </p>
              <p className="mt-2 text-[1.05rem] leading-relaxed text-stone-700 dark:text-slate-300/90">
                For a suspected vulnerability, use our{" "}
                <Link
                  className="font-semibold text-brand hover:text-brand-dark"
                  href="/security"
                >
                  Security
                </Link>{" "}
                guidance. For data requests, read the{" "}
                <Link
                  className="font-semibold text-brand hover:text-brand-dark"
                  href="/privacy"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Browse Issues Section */}
      <section className="border-t border-line bg-surface-strong">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-line bg-surface px-6 py-8 shadow-sm sm:px-10">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-brand">
                Explore the public record
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                Want to see the public record first?
              </h2>
              <p className="mt-2 text-[1.05rem] text-stone-700 dark:text-slate-300/90">
                Browse current reports before getting in touch.
              </p>
            </div>
            <Link href="/issues" className={buttonStyles({ size: "lg" })}>
              Browse issues
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
