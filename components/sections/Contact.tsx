import { profile } from "@/content/profile";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FlameDrift } from "@/components/ui/FlameDrift";
import {
  ContactForm,
  SendMessageLink,
} from "@/components/sections/ContactForm";

/**
 * Chapter 08. A flame panel (a glow drifting along its bottom edge, under
 * film grain) holds the chapter's headline and its two ways in: email, or the
 * form below it.
 */
export function Contact() {
  return (
    <section id="contact" className="relative w-full py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        {/* The flame sits under the panel rather than inside it, so it shows
            through the side borders as the panel's own background would.
            inset-y-px stops it at the top and bottom borders (1px), as a
            background sized to the padding box does. Both take the radius
            from here. Jet Black under both keeps the site's petals out of
            the panel. */}
        <div className="bg-bg relative rounded-4xl">
          <FlameDrift className="inset-y-px rounded-[inherit]" />
          <div className="border-hairline grain relative rounded-[inherit] border px-6 pt-10 pb-40 md:px-12 md:pt-14 md:pb-48 lg:px-16 lg:pt-16 lg:pb-56">
            <Eyebrow chapter="contact" />
            <h2 className="text-display mt-6 max-w-[14ch] md:mt-8">
              building something with ai? let&apos;s talk.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
              <Button href={`mailto:${profile.links.email}`} magnetic>
                Email me
              </Button>
              <SendMessageLink>Send a message</SendMessageLink>
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
