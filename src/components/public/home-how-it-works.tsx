import { CheckCircle2, MapPin, Search } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";

const steps = [
  { icon: MapPin, title: "Pin the problem", text: "Add a location, a photo and a short description. It takes under a minute." },
  { icon: Search, title: "Follow the progress", text: "Your report gets a public timeline, from pending to in progress to resolved." },
  { icon: CheckCircle2, title: "See it fixed", text: "Field teams update the status and leave a resolution note when the job is done." },
];

export function HomeHowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">How it works</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-ink">
            A clear loop from report to resolution.
          </h2>
          <p className="mt-5 max-w-md text-[1.1rem] text-stone-700 dark:text-slate-300/90">
            No lost emails, no mystery ticket numbers. Every report has a public status, an owner and a timestamp.
          </p>
          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
            <div className="flex -space-x-2">
              {["AM", "JR", "SK"].map((item) => (
                <Avatar key={item} name={item} size="sm" className="border-2 border-surface" />
              ))}
            </div>
            <p className="text-sm text-stone-700 dark:text-slate-300/90">
              Built for citizens, administrators and field personnel — everyone sees the same source of truth.
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          {steps.map((step, index) => (
            <div key={step.title} className="flex gap-5 rounded-2xl border border-line bg-surface p-5 shadow-sm">
              <div className="flex flex-col items-center">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-solid text-lg font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < steps.length - 1 ? <span className="mt-2 h-full w-px bg-line" /> : null}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <step.icon className="h-5 w-5 text-brand" />
                  <h3 className="text-xl font-bold text-ink">{step.title}</h3>
                </div>
                <p className="mt-2 text-[1.05rem] text-slate-700 dark:text-slate-300/90">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
