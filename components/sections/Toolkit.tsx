import Image from "next/image";
import {
  Blocks,
  Brain,
  Cloud,
  CodeXml,
  Cpu,
  Database,
  type LucideIcon,
} from "lucide-react";
import { toolGroups, toolRows, type ToolGroup } from "@/content/techstack";
import { chip } from "@/components/ui/styles";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Marquee } from "@/components/ui/Marquee";
import { MarqueeGroup } from "@/components/ui/MarqueeGroup";
import { existsInPublic } from "@/lib/public-files";

/** Stand-ins until the 3D icons land in public/icons/<id>.png. */
const fallbackIcons: Record<ToolGroup["id"], LucideIcon> = {
  "ai-ml": Brain,
  languages: CodeXml,
  frameworks: Blocks,
  data: Database,
  cloud: Cloud,
  hardware: Cpu,
};

/**
 * Chapter 06. The six groups as cards (stacked, two columns from md, three
 * from lg, equal height in each row), then the everyday tools in two marquee
 * rows running opposite ways, full bleed.
 */
export function Toolkit() {
  return (
    <section id="toolkit" className="bg-bg relative w-full py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Eyebrow chapter="toolkit" />
        <h2 className="mt-5">what i build with</h2>

        <ul
          role="list"
          className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3"
        >
          {toolGroups.map((group) => (
            <GroupCard key={group.id} group={group} />
          ))}
        </ul>
      </div>

      <MarqueeGroup title="everyday tools" className="mt-16 md:mt-24">
        <Marquee items={toolRows[0]} />
        <Marquee items={toolRows[1]} reverse />
      </MarqueeGroup>
    </section>
  );
}

function GroupCard({ group }: { group: ToolGroup }) {
  const src = `/icons/${group.id}.png`;
  const Icon = fallbackIcons[group.id];

  return (
    <li className="bg-surface border-hairline flex flex-col rounded-3xl border p-6 md:p-7">
      <div className="relative size-20">
        {existsInPublic(src) ? (
          <Image
            src={src}
            alt=""
            width={160}
            height={160}
            sizes="5rem"
            className="size-full object-contain"
          />
        ) : (
          <>
            <div
              aria-hidden="true"
              className="flame-glow absolute -inset-3 rounded-full opacity-50 blur-xl"
            />
            <div className="border-hairline bg-bg/60 relative grid size-full place-items-center rounded-full border">
              <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className="text-text size-8"
              />
            </div>
          </>
        )}
      </div>
      <h3 className="font-heading text-h3 mt-8">{group.title}</h3>
      <ul role="list" className="mt-4 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li key={item} className={chip}>
            {item}
          </li>
        ))}
      </ul>
    </li>
  );
}
