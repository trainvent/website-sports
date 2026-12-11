import type { MetadataRoute } from "next";
import { PATHS, SITE_URL } from "@/lib/content";
import { GUIDES } from "@/lib/docs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ...(["home", "privacy", "docs"] as const).map((key) => ({
      en: PATHS.en[key],
      de: PATHS.de[key],
    })),
    ...GUIDES.map(({ slug }) => ({
      en: `${PATHS.en.docs}${slug}/`,
      de: `${PATHS.de.docs}${slug}/`,
    })),
  ];

  return pages.flatMap((paths) => {
    const languages = {
      en: `${SITE_URL}${paths.en}`,
      de: `${SITE_URL}${paths.de}`,
      "x-default": `${SITE_URL}${paths.en}`,
    };
    return (["en", "de"] as const).map((lang) => ({
      url: languages[lang],
      alternates: { languages },
    }));
  });
}
