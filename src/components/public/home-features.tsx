import { BarChart3, ClipboardList, Clock, MapPin, Search, Users } from "lucide-react";

const features = [
  { icon: ClipboardList, title: "Quick reporting", text: "Capture the category, location and a photo without filling in a long form." },
  { icon: Clock, title: "Clear status trail", text: "Every change from pending to resolved is timestamped and visible to the public." },
  { icon: MapPin, title: "Location-aware issues", text: "Reports carry a precise place so neighbors and field teams know where to act." },
  { icon: Search, title: "Search and filters", text: "Find reports by keyword, category, status or priority in a few clicks." },
  { icon: Users, title: "Role-based dashboards", text: "Residents, administrators and field staff each get the tools they need." },
  { icon: BarChart3, title: "Public impact stats", text: "See how many issues were reported and resolved across the community." },
];

export function HomeFeatures() {
  return (
    <section id="features" className="border-y border-line bg-surface-muted/60">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">Platform features</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-ink">
              Everything a neighborhood needs to move from complaint to fix.
            </h2>
          </div>
          <p className="text-[1.1rem] text-stone-700 dark:text-slate-300/90 lg:max-w-sm">
            One shared record for residents, administrators and field teams — with no lost updates.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-2xl border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand-solid group-hover:text-white">
                <feature.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-ink">{feature.title}</h3>
              <p className="mt-3 text-[1.05rem] text-stone-700 dark:text-slate-300/90">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
