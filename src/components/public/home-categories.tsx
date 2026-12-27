import Link from "next/link";
import { CategoryIcon } from "@/components/issues/issue-badges";
import { CATEGORY_OPTIONS } from "@/lib/constants";

export function HomeCategories() {
  return (
    <section id="categories" className="border-y border-line bg-surface/50">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              What can be reported
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink">
              The everyday things that matter.
            </h2>
          </div>
          <Link href="/issues" className="text-[1rem] font-semibold text-brand hover:text-brand-dark">
            Browse all reports →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {CATEGORY_OPTIONS.map((category, index) => (
            <Link
              key={category.value}
              href={`/issues?category=${category.value}`}
              className={`group rounded-2xl border border-line bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/20 hover:shadow-md lg:col-span-2 ${
                index === 3 ? "lg:col-start-2" : ""
              }`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand-solid group-hover:text-white">
                <CategoryIcon category={category.value} className="h-5 w-5" />
              </span>
              <p className="mt-5 text-xl font-bold text-ink">{category.label}</p>
              <p className="mt-3 text-[1.05rem] text-stone-700 dark:text-slate-300/90">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
