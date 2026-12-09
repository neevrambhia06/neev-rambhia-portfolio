# AGENTS.md

Rules for any coding agent in this repo: a Next.js 15 (App Router) + Tailwind v4 portfolio, being redesigned as a dark, cinematic, chaptered story on the `redesign` branch. `CLAUDE.md` imports this file.

## Design rules

- Colours, 85/10/5: Jet Black #0B0B0B (surfaces #141414, #1C1C1C) for backgrounds; Soft White #F2F0EB for text, primary buttons and 10%-opacity hairlines (muted text = Soft White at 64%); Flame Orange #FF5A1F as the only accent (one word per headline, active states, CTA hover, glows; glow stop #8A2A08). No other hues. Use the tokens from `app/globals.css`, never raw hex in components.
- Type: Outfit (display/headings), Inter (body), JetBrains Mono (eyebrows, labels). Headings lowercase where the design says so.
- Structure: the home page is chapters 00–09 (numbered only in the open menu); every section has an id, a name-only eyebrow (`● <name>`, no counter) in mono, and a lowercase h2.
  - Chapters live in `lib/chapters.ts`. A chapter with `enabled: false` is hidden from the nav, menu and footer, but keeps its number; writing is `"with-posts"`: shown only while `content/blog` has a published post (`hasPosts()` in `lib/blog.ts`, passed from the root layout to Nav and Menu).
  - Mono labels, chips and label links share the class strings in `components/ui/styles.ts` (`monoLabel`, `eyebrowLabel`, `chip`, `stretchedLink`, `labelLink`); in-site label links with an arrow ("case study →", "← all projects") are `ArrowLink` (`components/ui/ArrowLink.tsx`), and larger arrow links (a case study's "next") reuse its `arrowNudge`.
- Glass: one recipe only (the `glass` utility in `globals.css`).
- Petals: the site-wide sakura canvas (`components/ui/SakuraRain.tsx`, mounted once in the root layout) sits under everything at `-z-10`, over the body's Jet Black. Sections and page wrappers stay transparent (no `bg-bg`) so it shows; only real surfaces (cards, panels, menu, curtains, form fields) paint `bg-bg` or a surface token, or use glass.
- Motion: Framer Motion + Lenis only. Do not add GSAP, anime.js or other animation libraries. Every animation has a still fallback under prefers-reduced-motion (use `useReducedMotion`), and nothing hides content from screen readers or keyboard users. No scroll-jacking beyond the one pinned carousel.
- UI components copied from reactbits.dev, 21st.dev, skiper-ui.com, reui.io or ui.watermelon.sh go in `components/ui` as single files, restyled to these tokens, with their dependencies checked first. Never install a whole kit.
- Performance: home page First Load JS stays under ~220 kB (192 kB at the last build, 2026-12-10, with the site-wide petals; case studies 157 kB, /blog 117 kB). Images via `next/image` with `sizes`. The hero is type only (no image, frame or glow), so its LCP is the headline.
- Accessibility: real buttons and links, visible focus (Flame Orange 2px outline), 4.5:1 text contrast, alt text on every image, touch targets at least 44px.

## CSS units

- rem for font sizes (one-off sizes like `text-[0.625rem]`; fluid type = `clamp()` with rem bounds and a rem + vw middle). Never px or bare vw for type.
- % for fluid layout widths. Fixed component sizes that hold text use rem.
- px for borders, outlines, rings, shadows and 1px lines (write those as `h-px` / `w-px`: the check below flags `h-[1px]`).
- Viewport units (svh/vh, vw) for full-screen sections; keep `w-full` on top-level sections (100vw overflows on Windows).
- em for button padding, so it scales with the button's text.
- Exempt: `opengraph-image.tsx`, `icon.tsx`, `apple-icon.tsx` (ImageResponse needs px), motion offsets, blur amounts, `next/image` sizes.
- Check: `grep -rnE "text-\[[0-9.]+(px|vw)\]|(w|max-w|min-w|min-h|h)-\[[0-9.]+(px|vw)\]" app components` should print nothing outside exempt files.

## Claude Code toolkit

Taken stock on 2026-12-06 in a Claude Code CLI session. Sign-ins and connections change between sessions, so re-check at the start of a phase.

### Skills to use here

- `frontend-design:frontend-design`: aesthetic direction, type and composition. Load it at the start of every visual phase.
- `better-interface`: one ranked review of a screen across accessibility, layout, writing, type, colour, polish and motion. Run it on each finished chapter.
- `better-accessibility`: keyboard and focus, ARIA, accessible names, forms, reduced motion and zoom, checked against WCAG 2.2.
- `better-motion`: what should animate, with exact durations, easing and distances, plus the reduced-motion still.
- `better-typography`: type scale, fluid `clamp()` sizes, tracking and wrapping for Outfit, Inter and JetBrains Mono.
- `better-layout`: grouping, alignment, reading order and responsive structure at 390, 768 and 1440 px.
- `better-colors`: token naming and contrast checks for the 85/10/5 palette.
- `better-ui`: radii, shadows, optical alignment, icon states and the glass surface.
- `better-writing`: eyebrows, headings, CTAs, form labels, errors and empty states.
- `build-design`: builds from a Figma frame or a reference image with the existing tokens and components.
- `code-review` and `simplify`: review the diff before every commit (working method step 6).
- `security-review` and `owasp-security-audit:security-audit`: the contact form, external content, CSP and headers.
- `run`: starts `next dev` and drives the app to see a change working.
- superpowers: `brainstorming` when a design isn't settled; `writing-plans` and `executing-plans` for long phases; `dispatching-parallel-agents` and `subagent-driven-development` for independent work; `systematic-debugging` for any bug or failed check; `verification-before-completion` before every commit; `requesting-code-review` and `receiving-code-review`; `using-git-worktrees` to run `next build` without breaking a running `next dev`; `finishing-a-development-branch` when the redesign is ready to merge.
- `dataviz`: only if a chapter shows numbers as a chart.
- `update-config` and `fewer-permission-prompts`: hooks and permission allowlists in `.claude/settings.json`.

### User-only skills

Claude can't start these; type the command: `/interface-review` (interface regressions in a branch or diff), `/variant` (several versions of a component to choose from), `/state-machine` (every state of a component on a throwaway page), `/break` (stress-tests a component), `/explain-interface` (how a site or effect was built, from a URL or screenshot), `/afk` and `/upskill`. `/ship` and `/steward` push and open pull requests, so not until you say so.

### Browser (working method step 5)

No Playwright MCP or Claude in Chrome tools are connected (the `claude-in-chrome` and `chrome-browser` skills apply once Claude in Chrome is). Use the global `playwright-cli` (0.1.25, headless Chrome): `open http://localhost:3000`, `resize 390 844`, `set-reduced-motion reduce`, `press Tab`, `snapshot`, `screenshot --filename=<name>.png`, `console`, `close`. Run it from a folder outside the repo, such as the session scratchpad: it writes `.playwright-cli/` into the current folder.

### MCP servers

- Context7 (context7 plugin): current docs for Next.js 15, Framer Motion, Lenis and next-mdx-remote. Needs a one-time sign-in: `/mcp`, then context7. Until then, read the official docs page with the `web-fetch` agent.
- Figma (claude.ai connector): needs sign-in; only if a design lives in Figma (pairs with `build-design`).
- claude-artifacts: publishes a private page, such as a storyboard to share. Optional.
- Not used here: GitHub plugin (fails to connect, and there's no `gh` CLI), Gmail, Google Calendar, Drive, Docs, Sheets and Slides, Canva, Claude Docs, Apify, Supabase, and the data plugin's Amplitude, Atlassian, Hex and Definite.

### Subagents

- `Explore`: read-only sweeps, such as every usage of a component, token or content field before deleting or renaming it.
- `Plan`: an implementation plan for a big phase (the pinned carousel, MDX).
- `general-purpose` and `claude`: independent work in parallel, such as the accessibility and reduced-motion review while the main thread builds.
- `fork`: a background copy of the current session, with its full context.
- `web-fetch`: reads an official docs page (no WebFetch tool in this session; WebSearch is available).
- `claude-code-guide`: questions about Claude Code itself (hooks, MCP, settings).
- Not used here: `statusline-setup`, `apify:apify`.

### Plugins and CLIs

- Plugins: superpowers, frontend-design, context7 and owasp-security-audit are used here; github fails to connect; ralph-loop, supabase, supabase-expert, data and apify aren't used here.
- Global CLIs: `21st` (`21st search`, then `21st get <id>`, prints a 21st.dev component's code to copy into `components/ui`; don't pass `--context`, which reads package.json, globals.css and the Tailwind config for 21st), `vercel` (deploys, only when asked).
- Skills not used here: agent-reach, claude-api, docs, docx, pptx, xlsx, pdf, google-workspace, deep-research, computer-use, built-in-browser, morning, import-memory, skill-creator, plugin-authoring, claude-approvals, keybindings-help, loop, schedule, init, ralph-loop, the data, supabase and apify skills, and superpowers `test-driven-development` (no test runner yet), `writing-skills` and `diagnosing-superpowers`.

## Working method (every phase)

1. Plan first: read AGENTS.md and every file the phase touches. Think hard about the design and edge cases, write a short plan (files, components, risks), then go ahead; ask me only if a choice would change the design.
2. Current docs, not memory: before using Next.js 15 App Router APIs, Framer Motion, Lenis, next-mdx-remote or any copied component, check current docs (Context7 MCP if available, else the official docs page).
3. Use the right tools: use any installed skill that fits (a frontend-design skill for every visual phase). Run subagents in parallel for independent work: an Explore agent to find every usage before deleting or renaming, another to review accessibility and reduced motion while you build. Keep the main thread for decisions and edits.
4. Build with care: production quality, not a demo. Follow the Design rules and CSS units above. Prefer typed server components; use client components only where motion or state needs them.
5. Verify like a user: with the dev server on http://localhost:3000, use a browser tool (Playwright MCP or Claude in Chrome) to open the changed pages at 390px, 768px and 1440px wide, take screenshots, and check again with reduced motion emulated and with keyboard only. Compare against the storyline and fix what looks wrong before committing. If no browser tool is available, say so and tell me exactly what to look at.
6. Review your own diff: run the code-review and simplify skills if installed (security-review for anything touching the contact form or external content), fix real findings, then format, typecheck, lint and commit.
7. Report back in a few lines: what changed, the screenshots you took, any TODOs left, anything you need from me.

## Workflow

- Work on the `redesign` branch. Commit after each prompt with the message given; never push unless I say so.
- Before each commit: `npm run format`, `npx tsc --noEmit`, `npm run lint`. Never run `next build` while `next dev` is running (they share `.next`).
- New third-party origins (fonts, images, scripts) must be added to the CSP in `next.config.ts`.
- Content lives in `content/*.ts`; components read from it, never hard-code facts.
