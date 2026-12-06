import { Database, Cpu, Wrench, Code2, Blocks } from "lucide-react";
import { techstack } from "@/content/techstack";
import { Reveal } from "@/components/ui/Reveal";

const iconMap: Record<string, React.ElementType> = {
  "Languages & OOP": Code2,
  "Frameworks & Libraries": Blocks,
  Databases: Database,
  "Hardware & IoT": Cpu,
  Tools: Wrench,
};

export function TechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="bg-bg border-border-strong relative border-t py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="border-border-strong mb-16 flex flex-col justify-between border-b pb-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <h2
              id="tech-stack-heading"
              className="text-h2 font-heading text-text-primary"
            >
              Engineering Stack
            </h2>
            <p className="text-text-secondary mt-4 max-w-xl">
              A structured overview of the technologies I use to build systems
              from the ground up.
            </p>
          </div>
          <p className="text-label text-text-muted hidden font-mono md:block">
            04 / FOUNDATION
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
          {techstack.map((category, index) => {
            const Icon = iconMap[category.label] || Blocks;

            return (
              <Reveal
                key={category.label}
                delay={index * 0.1}
                className="bg-bg-elevated border-border shadow-card flex flex-col gap-6 border p-6 md:flex-row md:items-center md:p-8"
              >
                <div className="flex w-full flex-shrink-0 flex-col gap-2 md:w-64">
                  <div className="flex items-center gap-3">
                    <Icon className="text-accent h-5 w-5" />
                    <h3 className="text-label text-text-primary font-mono font-bold tracking-widest uppercase">
                      {category.label.split(" (")[0]}
                    </h3>
                  </div>
                  {category.label.includes("(") && (
                    <p className="text-caption text-text-muted font-mono">
                      {`[ ${category.label.split("(")[1].replace(")", "")} ]`}
                    </p>
                  )}
                </div>

                <div className="md:border-border-strong flex flex-1 flex-wrap gap-3 border-l-0 md:border-l md:pl-8">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="bg-surface text-text-secondary border-border-strong border px-3 py-1.5 text-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
