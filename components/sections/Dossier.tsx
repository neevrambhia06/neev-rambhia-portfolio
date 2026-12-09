import { profile, type Education } from "@/content/profile";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineReveal } from "@/components/ui/LineReveal";
import { eyebrowLabel } from "@/components/ui/styles";
import { Words } from "@/components/ui/Words";
import { cn } from "@/lib/utils";

/**
 * Chapter 02. A glass file card of facts beside the bio. From lg the card
 * takes the left column, the heading, bio and certifications the right;
 * phones stack heading, card, bio. In the DOM the heading comes first, so
 * screen readers meet the chapter before its facts. The bio's lines rise
 * in as it scrolls into view.
 */
export function Dossier() {
  return (
    <section
      id="dossier"
      className="bg-bg relative w-full overflow-clip py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-y-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10">
        <header className="lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <Eyebrow chapter="dossier" />
          <h2 className="mt-5">the dossier</h2>
        </header>

        <div className="relative max-w-[34rem] lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          {/* Light behind the glass, so the blur has something to show. */}
          <div
            aria-hidden="true"
            className="flame-glow pointer-events-none absolute -top-16 -left-12 size-72 opacity-30 blur-3xl"
          />
          <FileCard />
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-2">
          <LineReveal className="max-w-[38rem] space-y-6">
            {profile.bio.map((paragraph, i) => (
              <p
                key={i}
                className={cn(
                  "text-body-lg",
                  i === 0 ? "text-text" : "text-text-muted"
                )}
              >
                <Words text={paragraph} />
              </p>
            ))}
          </LineReveal>

          <h3 className={cn(eyebrowLabel, "mt-12 font-normal")}>
            certifications
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {profile.certifications.map((certification) => (
              <li
                key={certification}
                className="border-hairline text-caption text-text-muted rounded-full border px-[0.9em] py-[0.35em]"
              >
                {certification}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The facts, typed up as a file: mono key/value rows on the one glass. */
function FileCard() {
  const { education, location, availability } = profile;
  const current = education.find((entry) => entry.current) ?? education[0];
  const previous = education.find((entry) => entry !== current);

  return (
    <div className="glass grain relative rounded-2xl">
      <p className="font-heading text-h3 border-hairline border-b px-5 py-4 font-bold md:px-6 md:py-5">
        {profile.name.toLowerCase()}
      </p>
      <dl className="px-5 font-mono text-[0.8125rem] leading-[1.6] md:px-6">
        <Row term="role">{profile.role}</Row>
        <Row term="base">
          {location.city}, {location.region}
        </Row>
        <Row term="education">
          <School entry={current} />
        </Row>
        {previous && (
          <Row term="previously">
            <School entry={previous} />
          </Row>
        )}
        <Row term="leadership">
          <TwoLines
            primary={profile.leadership.role}
            secondary={profile.leadership.organization}
          />
        </Row>
        <Row term="focus">{profile.focus.join(" · ")}</Row>
        <Row term="status">
          <span className="flex gap-2.5">
            <StatusDot open={availability.open} />
            {availability.label}
          </span>
        </Row>
      </dl>
    </div>
  );
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="border-hairline grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 border-b py-3.5 last:border-b-0 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-x-4">
      <dt className="text-text-muted">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function School({ entry }: { entry: Education }) {
  return (
    <TwoLines
      primary={entry.short.degree}
      secondary={`${entry.short.institution}, ${entry.short.period}`}
    />
  );
}

/** A row's value on two lines: the fact, then where it was, muted. */
function TwoLines({
  primary,
  secondary,
}: {
  primary: string;
  secondary: string;
}) {
  return (
    <>
      <span className="block">{primary}</span>
      <span className="text-text-muted block">{secondary}</span>
    </>
  );
}

/**
 * Flame Orange and pulsing while open, muted and still otherwise. Under
 * reduced motion the pulse ring is gone and the dot stays lit.
 */
function StatusDot({ open }: { open: boolean }) {
  return (
    // As tall as a line of text, so the dot sits on the first line if the
    // label wraps.
    <span aria-hidden="true" className="flex h-[1.6em] shrink-0 items-center">
      <span className="relative flex size-2">
        {open && (
          <span
            className="bg-accent absolute inset-0 animate-ping rounded-full opacity-75 motion-reduce:hidden"
            style={{ animationDuration: "2s" }}
          />
        )}
        <span
          className={cn(
            "relative size-2 rounded-full",
            open ? "bg-accent" : "bg-text-muted"
          )}
        />
      </span>
    </span>
  );
}
