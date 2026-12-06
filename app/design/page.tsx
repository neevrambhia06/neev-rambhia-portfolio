import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { palette } from "@/lib/palette";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false },
};

/**
 * Internal reference for the dark design system: colour tokens, type scale,
 * utilities and base components. Not linked from navigation; visit /design
 * in development. Source of truth: app/globals.css.
 */
const colours = [
  {
    token: "--bg",
    swatch: "bg-bg",
    value: palette.bg,
    role: "Jet Black. The page: 85% of every screen.",
  },
  {
    token: "--surface",
    swatch: "bg-surface",
    value: palette.surface,
    role: "Cards and panels.",
  },
  {
    token: "--surface-2",
    swatch: "bg-surface-2",
    value: palette.surface2,
    role: "Raised: hover fills, wells inside cards.",
  },
  {
    token: "--text",
    swatch: "bg-text",
    value: palette.text,
    role: "Soft White. Text and primary buttons. 17.3:1 on --bg.",
  },
  {
    token: "--text-muted",
    swatch: "bg-text-muted",
    value: "Soft White at 64%",
    role: "Supporting text. 7.3:1 on --bg.",
  },
  {
    token: "--hairline",
    swatch: "bg-hairline",
    value: "Soft White at 10%",
    role: "1px borders and rules.",
  },
  {
    token: "--accent",
    swatch: "bg-accent",
    value: palette.accent,
    role: "Flame Orange. One word per headline, active states, CTA hover, glows. 6.3:1 on --bg; Jet Black text on it.",
  },
  {
    token: "--accent-deep",
    swatch: "bg-accent-deep",
    value: palette.accentDeep,
    role: "The glow's outer stop. Never text.",
  },
];

const typeScale = [
  {
    name: "text-hero",
    spec: "Outfit 700, clamp(4rem, 1rem + 16vw, 18rem)",
    sample: <p className="font-heading text-hero font-bold">neev</p>,
  },
  {
    name: "text-stat",
    spec: "Outfit 700, clamp(3rem, 2rem + 4vw, 6rem)",
    sample: <p className="font-heading text-stat font-bold">128</p>,
  },
  {
    name: "text-h2",
    spec: "Outfit 700, lowercase chapter headings",
    sample: (
      <p className="font-heading text-h2 font-bold">
        selected <span className="text-accent">work</span>
      </p>
    ),
  },
  {
    name: "text-body",
    spec: "Inter 400",
    sample: (
      <p className="text-body text-text-muted max-w-prose">
        Supporting copy sits in Soft White at 64%, set in Inter with a 1.6 line
        height and kept under 80 characters a line.
      </p>
    ),
  },
  {
    name: "text-label",
    spec: "JetBrains Mono, chapter counters and labels",
    sample: <Eyebrow index={3} label="selected work" active />,
  },
];

export default function DesignPage() {
  // Internal reference only: available in local dev, 404 in production.
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-6xl px-6 pt-40 pb-32 outline-none sm:px-8"
    >
      <Eyebrow index={0} label="design system" active />
      <h1 className="mt-6">tokens and parts</h1>
      <p className="text-text-muted mt-6 max-w-prose">
        Three colours, three typefaces, one glass recipe. Values live in
        app/globals.css; this page reads them through the same utilities the
        site uses.
      </p>

      <Section id="colour" index={1} title="colour">
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {colours.map((colour) => (
            <li
              key={colour.token}
              className="border-hairline overflow-hidden rounded-xl border"
            >
              <div className={`h-24 ${colour.swatch}`} />
              <div className="p-4">
                <p className="text-label font-mono">{colour.token}</p>
                <p className="text-caption text-text-muted mt-1 font-mono">
                  {colour.value}
                </p>
                <p className="text-text-muted mt-3 text-sm">{colour.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="type" index={2} title="type">
        <dl className="mt-10 grid gap-12">
          {typeScale.map((step) => (
            <div key={step.name} className="border-hairline border-t pt-6">
              <dt className="text-label text-text-muted font-mono">
                {step.name}: {step.spec}
              </dt>
              <dd className="mt-4 overflow-hidden">{step.sample}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="components" index={3} title="components">
        <div className="mt-10 grid gap-10">
          <Demo title="Button: as a button">
            <div className="flex flex-wrap gap-4">
              <Button>Primary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="accent">Accent</Button>
              <Button disabled>Disabled</Button>
            </div>
          </Demo>
          <Demo title="Button: as a link">
            <div className="flex flex-wrap gap-4">
              <Button href="/projects">Selected work</Button>
              <Button href="/#contact" variant="ghost">
                Get in touch
              </Button>
              <Button href="/" variant="accent" magnetic>
                Back to the start
              </Button>
            </div>
          </Demo>
          <Demo title="Eyebrow: active and inactive">
            <div className="grid gap-2">
              <Eyebrow index={3} label="selected work" active />
              <Eyebrow index={4} label="experience" />
            </div>
          </Demo>
        </div>
      </Section>

      <Section id="surfaces" index={4} title="glass, grain and glow">
        <div className="grain border-hairline bg-bg relative mt-10 overflow-hidden rounded-3xl border">
          <div aria-hidden="true" className="flame-glow absolute inset-0" />
          <div className="relative grid min-h-[28rem] place-items-center p-6 sm:p-12">
            <div className="glass max-w-sm rounded-2xl p-6">
              <Eyebrow index={5} label="glass" active />
              <p className="text-text-muted mt-3 text-sm">
                Jet Black at 40% over a 16px blur, a hairline border and a Soft
                White highlight along the top edge. The panel sits on a flame
                glow, with film grain over both.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="motion" index={6} title="reveal">
        <p className="text-text-muted mt-6 max-w-prose">
          Each card below fades up 1.5rem on the shared expo-out curve as it
          scrolls in, 0.1s apart. With reduced motion or without JS they are
          simply there.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {["first", "second", "third"].map((name, index) => (
            <li key={name}>
              <Reveal
                delay={index * 0.1}
                className="bg-surface border-hairline rounded-xl border p-6"
              >
                <p className="font-heading text-h3 font-bold">{name}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}

/** A chapter of this page: eyebrow, h2 and content. The id is also the eyebrow label. */
function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-24">
      <Eyebrow index={index} label={id} />
      <h2 id={id} className="mt-4">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** One component demo under a mono caption. */
function Demo({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-label text-text-muted font-mono font-normal">
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}
