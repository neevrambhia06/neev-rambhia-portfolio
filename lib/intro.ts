/**
 * Chapter 00's switch, shared by the intro (components/sections/Intro.tsx)
 * and the root layout. A plain module: the layout is a server component and
 * needs the script's text, not a client reference.
 */

/** sessionStorage key: set once the intro has played in this tab. */
export const INTRO_SEEN_KEY = "intro-seen";

/**
 * Runs in <head> before first paint and decides whether chapter 00 plays:
 * not when it has played this session, when the URL has a hash (a link to a
 * chapter) or under reduced motion. Sets html[data-intro] to "play" or
 * "skip"; the intro sets it to "done" when it ends. CSS keys the intro layer
 * and the hero headline's reveal off it, so a visit without JS sees neither.
 */
export const introScript = `(function(){var s="skip";try{if(!sessionStorage.getItem("${INTRO_SEEN_KEY}")&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches)s="play"}catch(e){}document.documentElement.dataset.intro=s})()`;

/**
 * Browser only: true while chapter 00 plays over the hero
 * (html[data-intro="play"]).
 */
export function introPlaying() {
  return document.documentElement.dataset.intro === "play";
}

/** Browser only: calls back whenever html[data-intro] changes. */
export function subscribeIntro(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-intro"],
  });
  return () => observer.disconnect();
}
