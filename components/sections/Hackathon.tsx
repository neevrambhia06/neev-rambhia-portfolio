import { achievements } from "@/content/achievements";
import { Reveal } from "@/components/ui/Reveal";

export function Hackathon() {
  const hackathon = achievements.find(
    (a) => a.category === "hackathon" && a.highlight
  );
  const certs = achievements.filter((a) => a.category === "certification");

  return (
    <section
      id="hackathon"
      aria-labelledby="hackathon-heading"
      className="bg-surface border-hairline relative overflow-hidden border-t py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="border-hairline relative z-10 mb-16 flex flex-col justify-between border-b pb-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <h2
              id="hackathon-heading"
              className="text-h2 font-heading text-text"
            >
              Hackathon & Certifications
            </h2>
          </div>
          <p className="text-label text-text-muted hidden font-mono md:block">
            05 / HACKATHON
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Hackathon Highlight - Dedicated Typographic Section */}
          {hackathon && (
            <div className="mb-12 w-full lg:col-span-12">
              <div className="bg-bg border-hairline relative flex min-h-[25rem] flex-col justify-between overflow-hidden rounded-lg border p-8 md:min-h-[31.25rem] md:p-16">
                {/* Giant Typographic Focal Point */}
                <div
                  className="font-heading pointer-events-none absolute -top-12 -right-8 text-[11.25rem] leading-none font-bold tracking-tighter opacity-[0.03] select-none md:-top-24 md:-right-16 md:text-[18.75rem]"
                  aria-hidden="true"
                >
                  TOP 10
                </div>

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="mb-16 flex items-center gap-4">
                    <div className="bg-accent text-bg flex h-12 w-12 items-center justify-center font-mono text-xl font-bold">
                      #10
                    </div>
                    <div>
                      <p className="text-text-muted font-mono text-sm font-bold tracking-widest uppercase">
                        TODO(content): Add Confirmed Hackathon Name
                      </p>
                      <p className="font-heading text-text text-lg font-bold">
                        Competitive Placement
                      </p>
                    </div>
                  </div>

                  <div className="max-w-2xl">
                    <h3 className="font-heading text-text mb-6 text-4xl leading-tight font-bold md:text-5xl">
                      Built CodeAtlas and secured a Top 10 placement globally.
                    </h3>
                    <p className="text-text-muted font-body text-lg leading-relaxed">
                      Validating the ability to architect and build robust AI
                      software reasoning engines rapidly under strict time
                      constraints.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Certifications List */}
          {certs.map((achievement, index) => (
            <Reveal
              key={achievement.title}
              delay={index * 0.1}
              className="bg-surface border-hairline hover:bg-bg flex h-full flex-col rounded-lg border-t border-b p-8 transition-colors sm:border lg:col-span-6"
            >
              <div className="text-label text-accent mb-4 flex items-center gap-2 font-mono uppercase">
                <span className="bg-accent h-1 w-1 rounded-full" />
                Certification
              </div>
              <h4 className="text-h3 font-heading text-text mb-2">
                {achievement.title}
              </h4>
              <p className="text-body text-text-muted mb-4 font-bold">
                {achievement.issuer}
              </p>
              {achievement.description && (
                <p className="text-text-muted mt-auto pt-6 text-sm leading-relaxed text-balance">
                  {achievement.description}
                </p>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
