import type { Metadata } from "next";
import { profile } from "@/content/profile";

const DEFAULT_SITE_URL = "https://neevrdev.vercel.app";

export const siteConfig = {
  name: profile.name,
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(
    /\/+$/,
    ""
  ),
  description: `${profile.name} — ${profile.role}`,
};

/** schema.org Person for the site owner, built from content/profile.ts. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteConfig.url,
    jobTitle: profile.role,
    email: `mailto:${profile.links.email}`,
    sameAs: [profile.links.github, profile.links.linkedin],
    alumniOf: profile.education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
    })),
  };
}

/** Serialize JSON-LD for a <script> tag, escaping "<" so content can't close the tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// Preview images come from the opengraph-image.tsx files, not from here.
export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

/** Served by app/opengraph-image.tsx. */
const siteOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Neev Rambhia, AI/ML engineer and full-stack developer",
};

type PageMetadataInput = {
  title: string | { absolute: string };
  description: string;
  /** Site-relative path, e.g. "/projects". Resolved against metadataBase. */
  path: string;
  type?: "website" | "article";
  /** Set when the page's own segment has an opengraph-image file. */
  hasOwnOgImage?: boolean;
};

/**
 * Per-page metadata with a canonical URL and a full openGraph/twitter block.
 * Next.js replaces openGraph per page instead of merging it, so the site
 * defaults (type, siteName, card) are spread back in here. That replacement
 * also drops the root opengraph-image, so the site image is set explicitly
 * unless the segment provides its own (which Next adds only when the page's
 * openGraph has no `images` key). Twitter images are filled from openGraph.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  hasOwnOgImage = false,
}: PageMetadataInput): Metadata {
  // The layout's "%s | name" template only applies to <title>, so add it here.
  const socialTitle =
    typeof title === "string" ? `${title} | ${siteConfig.name}` : title;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...defaultMetadata.openGraph,
      type,
      title: socialTitle,
      description,
      url: path,
      ...(hasOwnOgImage ? {} : { images: [siteOgImage] }),
    },
    twitter: { ...defaultMetadata.twitter, title: socialTitle, description },
  };
}
