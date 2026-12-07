import { profile } from "@/content/profile";
import { CountUp } from "@/components/ui/CountUp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

/** "1,000" → 1000; "Top 10" or "15–20 s" → null: only plain numbers count up. */
const countable = (value: string) =>
  /^\d{1,3}(,\d{3})*$/.test(value) ? Number(value.replaceAll(",", "")) : null;

/**
 * Chapter 04. The figures in one row from lg, 2×2 below, split by hairlines.
 * Columns are at least as wide as their figure, so "15–20 s" never runs into
 * its neighbour. Each stat reads label first for screen readers (dt, then
 * dd); on screen the figure sits on top.
 */
export function Numbers() {
  return (
    <section id="numbers" className="bg-bg relative w-full py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Eyebrow chapter="numbers" />
        <h2 className="mt-5">by the numbers</h2>

        <dl className="border-hairline mt-12 grid grid-cols-[repeat(2,minmax(max-content,1fr))] border-y md:mt-16 lg:grid-cols-[repeat(4,minmax(max-content,1fr))]">
          {profile.stats.map((stat, i) => {
            const count = countable(stat.value);
            return (
              <div
                key={stat.value}
                className={cn(
                  "border-hairline flex flex-col-reverse justify-end gap-3 py-8 md:py-10",
                  // Phones: a cross of hairlines. lg: one rule between each.
                  i % 2 === 1
                    ? "border-l pl-5 md:pl-8 lg:pr-8"
                    : "pr-5 md:pr-8",
                  i >= 2 && "border-t lg:border-t-0",
                  i === 2 && "lg:border-l lg:pl-8"
                )}
              >
                {/* Wraps at the column's width instead of widening it. */}
                <dt className="text-text-muted w-0 min-w-full">{stat.label}</dt>
                <dd className="font-heading text-stat text-text font-bold tabular-nums">
                  {count === null ? stat.value : <CountUp value={count} />}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
