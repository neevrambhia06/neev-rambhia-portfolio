import { profile } from "@/content/profile";
import { CountUp } from "@/components/ui/CountUp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

/** "1,000" → 1000; "Top 10" or "15–20" → null: only plain numbers count up. */
const countable = (value: string) =>
  /^\d{1,3}(,\d{3})*$/.test(value) ? Number(value.replaceAll(",", "")) : null;

/**
 * Chapter 04. The figures in four equal columns from xl, 2×2 below, split by
 * hairlines. Units are set at half size so every figure fits its column.
 * Each stat reads label first for screen readers (dt, then dd); on screen
 * the figure sits on top.
 */
export function Numbers() {
  return (
    <section id="numbers" className="bg-bg relative w-full py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Eyebrow chapter="numbers" />
        <h2 className="mt-5">by the numbers</h2>

        <dl className="border-hairline mt-12 grid grid-cols-2 border-y md:mt-16 xl:grid-cols-4">
          {profile.stats.map((stat, i) => {
            const count = countable(stat.value);
            return (
              <div
                key={stat.value}
                className={cn(
                  "border-hairline flex min-w-0 flex-col-reverse justify-end gap-3 py-8 md:py-10",
                  // 2×2: a cross of hairlines. xl: one rule between each.
                  i % 2 === 1
                    ? "border-l pl-5 md:pl-6 xl:pr-6"
                    : "pr-5 md:pr-6",
                  i >= 2 && "border-t xl:border-t-0",
                  i === 2 && "xl:border-l xl:pl-6"
                )}
              >
                <dt className="text-text-muted">{stat.label}</dt>
                <dd className="font-heading text-stat text-text font-bold whitespace-nowrap tabular-nums">
                  {count === null ? stat.value : <CountUp value={count} />}
                  {stat.unit && (
                    // A narrow no-break space: the unit never wraps alone.
                    <span className="text-text-muted text-[0.5em]">
                      {"\u202F"}
                      {stat.unit}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
