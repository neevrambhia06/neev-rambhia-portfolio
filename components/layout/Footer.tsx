import Link from "next/link";
import { profile } from "@/content/profile";
import { hasPosts, visibleChapters } from "@/lib/blog";
import { type ChapterId, getChapter } from "@/lib/chapters";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PlainLink } from "@/components/ui/PlainLink";
import { ChapterLink } from "@/components/layout/ChapterLink";
import { BackToTop, FooterWordmark } from "@/components/layout/FooterParts";

const FOOTER: ChapterId = "footer";

/** The chapters linked under "pages", when they're shown. */
const linkedChapters: readonly ChapterId[] = ["work", "journey", "writing"];

const socials = [
  { label: "github", href: profile.links.github },
  { label: "linkedin", href: profile.links.linkedin },
  { label: "email", href: `mailto:${profile.links.email}` },
];

const columnLabel = "text-label tracking-eyebrow text-text-muted font-mono";
const link =
  "text-text hover:text-accent ease-expo inline-flex min-h-11 items-center transition-colors duration-200";

/**
 * Chapter 09: page links, socials and where Neev is based, then the name,
 * large. Server-rendered; the wordmark and "back to top" are client parts.
 */
export function Footer() {
  const headingId = `${FOOTER}-heading`;
  const showBlog = hasPosts();
  const chapterLinks = visibleChapters()
    .map((chapter) => chapter.id)
    .filter((id) => linkedChapters.includes(id));

  return (
    <footer
      id={FOOTER}
      aria-labelledby={headingId}
      className="bg-bg border-hairline relative w-full overflow-hidden border-t"
    >
      <div className="mx-auto w-full max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <Eyebrow chapter={FOOTER} />
        <h2 id={headingId} className="sr-only">
          {getChapter(FOOTER).title}
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 md:mt-14 md:grid-cols-3">
          <nav aria-label="Pages">
            <p className={columnLabel}>pages</p>
            <ul className="text-button mt-3 font-mono">
              {chapterLinks.map((id) => (
                <li key={id}>
                  <ChapterLink chapter={id} className={link}>
                    ./{id}
                    <span className="sr-only"> ({getChapter(id).title})</span>
                  </ChapterLink>
                </li>
              ))}
              <li>
                <Link href="/projects" className={link}>
                  ./projects
                  <span className="sr-only"> (all case studies)</span>
                </Link>
              </li>
              {showBlog && (
                <li>
                  <Link href="/blog" className={link}>
                    ./blog
                    <span className="sr-only"> (all posts)</span>
                  </Link>
                </li>
              )}
              <li>
                <PlainLink href={profile.links.resume} className={link}>
                  ./resume
                </PlainLink>
              </li>
            </ul>
          </nav>

          <div>
            <p className={columnLabel}>elsewhere</p>
            <ul className="text-button mt-3 font-mono">
              {socials.map((social) => (
                <li key={social.label}>
                  <PlainLink href={social.href} className={link}>
                    {social.label}
                  </PlainLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className={columnLabel}>based in</p>
            <p className="text-text text-button mt-3 flex min-h-11 items-center font-mono">
              {profile.location.city.toLowerCase()},{" "}
              {profile.location.region.toLowerCase()}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 w-full max-w-7xl px-5 pb-4 md:mt-24 md:px-8 md:pb-6">
        <FooterWordmark />
      </div>

      <div className="border-hairline mx-auto flex w-full max-w-7xl items-center justify-between gap-4 border-t px-5 py-4 md:px-8">
        <p className={columnLabel}>
          © {new Date().getFullYear()} {profile.name.toLowerCase()}
        </p>
        <BackToTop
          className={`${columnLabel} hover:text-text ease-expo min-h-11 transition-colors duration-200`}
        />
      </div>
    </footer>
  );
}
