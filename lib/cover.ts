/**
 * Full-screen layers that hide the page while they're up: the menu overlay
 * (components/layout/Menu) and the page-change curtain (app/template). The
 * site's petals (components/ui/SakuraRain) pause under them. A plain counter,
 * so overlapping covers each hold their own claim.
 */

let covers = 0;
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((listener) => listener());

/** Claim the screen as covered. Returns the release (safe to call twice). */
export function coverScreen() {
  covers += 1;
  notify();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    covers -= 1;
    notify();
  };
}

/** True while at least one cover is up. */
export function screenCovered() {
  return covers > 0;
}

/** Calls back whenever a cover goes up or comes down. */
export function subscribeCover(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}
