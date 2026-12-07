import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Whether a site-relative file ("/icons/data.png") is in public/ yet. Read at
 * build time, server only: until it is, callers show a placeholder.
 */
export const existsInPublic = (src: string) =>
  existsSync(path.join(process.cwd(), "public", src));
