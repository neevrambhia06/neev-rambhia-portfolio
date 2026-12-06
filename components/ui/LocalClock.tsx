"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: profile.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/**
 * The time where Neev is, "12:37", ticking on the minute. Client-only: the
 * page is static, so a server-rendered time would be the build's. Shows
 * --:-- until hydration, on the server and the first client render alike,
 * so the two always match.
 */
export function LocalClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let interval: number | undefined;
    const tick = () => setNow(new Date());
    tick();
    // Line up with the minute, then tick every 60 seconds.
    const timeout = window.setTimeout(
      () => {
        tick();
        interval = window.setInterval(tick, 60_000);
      },
      60_000 - (Date.now() % 60_000)
    );
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  return now ? (
    <time dateTime={now.toISOString()}>{clock.format(now)}</time>
  ) : (
    "--:--"
  );
}
