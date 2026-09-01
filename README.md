# neevrdev.vercel.app

My personal site: selected projects with case studies, experience and contact.

**Live:** [neevrdev.vercel.app](https://neevrdev.vercel.app)

<!-- Add a screenshot here -->

## Stack

`Next.js 15` (App Router) `React 19` `TypeScript` · `Tailwind v4` · `Lucide` (icons) · `GSAP` (scroll-driven reveals) `Framer Motion` (micro-interactions) · `Web3Forms` · `Vercel`

Type: Space Grotesk for headings, Manrope for body, both via `next/font`.

## Structure

```
app/          routes, layout, robots and sitemap
components/   layout/ (nav, footer) · sections/ (hero, projects…) · ui/
content/      all site copy and project data as typed TS
lib/          GSAP setup, fonts, metadata, utilities
```

Content is kept apart from components, so updating a project means editing `content/projects.ts` and nothing else.

## Run locally

```bash
npm install
echo "NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=..." > .env.local   # contact form
npm run dev
```
