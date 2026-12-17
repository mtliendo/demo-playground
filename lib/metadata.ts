import type { Metadata } from "next";
import { SITE } from "./site";

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Auth0 DevRel Toolbox — DevRel in a box. Plan a meetup, rehearse a talk, or find an Auth0 demo your audience can try.",
} as const;

export function pageMetadata({
  title,
  description = SITE.description,
  path,
  type = "website",
  draft = false,
}: {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article";
  draft?: boolean;
}): Metadata {
  const resolvedTitle = title ? `${title} · ${SITE.name}` : SITE.name;
  return {
    ...(title ? { title } : {}),
    description,
    ...(draft ? { robots: { index: false, follow: false } } : { alternates: { canonical: path } }),
    openGraph: {
      type,
      locale: "en_US",
      ...(draft ? {} : { url: path }),
      siteName: SITE.name,
      title: resolvedTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [
        {
          url: DEFAULT_OG_IMAGE.url,
          alt: DEFAULT_OG_IMAGE.alt,
        },
      ],
    },
  };
}
