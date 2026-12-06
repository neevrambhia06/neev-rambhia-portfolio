import { achievements } from "@/content/achievements";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxY } from "@/components/ui/ParallaxY";

export function Hackathon() {
  const hackathon = achievements.find(a => a.category === "hackathon" && a.highlight);
  const certs = achievements.filter(a => a.category === "certification");

  return (
    <section 
      id="hackathon" 
      aria-labelledby="hackathon-heading" 
      className="bg-surface py-32 border-t border-border-strong relative overflow-hidden"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-border-strong pb-8 relative z-10">
          <div>
            <h2 id="hackathon-heading" className="text-h2 font-heading text-text-primary">
              Hackathon & Certifications
            </h2>
          </div>
          <p className="hidden md:block text-label font-mono text-text-muted">
            05 / HACKATHON
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative z-10">
          
          {/* Hackathon Highlight - Dedicated Typographic Section */}
          {hackathon && (
            <div className="lg:col-span-12 w-full mb-12">
              <div className="bg-bg border border-border-strong rounded-lg p-8 md:p-16 relative overflow-hidden flex flex-col justify-between min-h-[400px] md:min-h-[500px]">
                
                {/* Giant Typographic Focal Point */}
                <ParallaxY
                  className="absolute -right-8 -top-12 md:-right-16 md:-top-24 select-none pointer-events-none opacity-[0.03] text-[180px] md:text-[300px] font-heading font-black leading-none tracking-tighter"
                  aria-hidden="true"
                >
                  TOP 10
                </ParallaxY>

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div className="flex items-center gap-4 mb-16">
                    <div className="w-12 h-12 flex items-center justify-center bg-accent text-bg font-bold font-mono text-xl">
                      #10
                    </div>
                    <div>
                      <p className="text-sm font-mono text-text-muted uppercase tracking-widest text-error font-bold">
                        TODO(content): Add Confirmed Hackathon Name
                      </p>
                      <p className="text-lg font-heading font-bold text-text-primary">
                        Competitive Placement
                      </p>
                    </div>
                  </div>

                  <div className="max-w-2xl">
                    <h3 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-6 leading-tight">
                      Built CodeAtlas and secured a Top 10 placement globally.
                    </h3>
                    <p className="text-text-secondary text-lg leading-relaxed font-body">
                      Validating the ability to architect and build robust AI software reasoning engines rapidly under strict time constraints.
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
              className="lg:col-span-6 bg-surface border-t border-b sm:border border-border-strong rounded-lg p-8 flex flex-col h-full hover:bg-bg transition-colors"
            >
              <div className="text-label font-mono text-accent mb-4 uppercase flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent" />
                Certification
              </div>
              <h4 className="text-h3 font-heading text-text-primary mb-2">
                {achievement.title}
              </h4>
              <p className="text-body font-bold text-text-secondary mb-4">
                {achievement.issuer}
              </p>
              {achievement.description && (
                <p className="text-sm text-text-secondary mt-auto pt-6 text-balance leading-relaxed">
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
