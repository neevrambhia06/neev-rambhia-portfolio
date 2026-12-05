import type { Metadata } from "next";
import { profile } from "@/content/profile";

const DEFAULT_SITE_URL = "https://neevrdev.vercel.app";

export const siteConfig = {
  name: profile.name,
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ""),
  description: `${profile.name} — ${profile.role}`,
  ogImage: "/og-placeholder.png",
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
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};
