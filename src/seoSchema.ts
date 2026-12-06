import { aboutStructuredData, creatorStructuredData } from "./aboutContent";
import type { Locale } from "./i18n";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildRouteStructuredData(params: {
  locale: Locale;
  mode: string;
  siteUrl: string;
  pageUrl: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  learningResourceType?: string;
}) {
  const { locale, mode, siteUrl, pageUrl, title, description, breadcrumbs, learningResourceType } = params;
  if (mode === "about") {
    return aboutStructuredData(locale, siteUrl, pageUrl);
  }
  const creator = creatorStructuredData(siteUrl);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      url: siteUrl,
      name: "Grammar Drill",
      inLanguage: ["en", "id"],
      author: { "@id": creator["@id"] },
    },
    {
      "@type": "WebApplication",
      "@id": `${siteUrl}#application`,
      name: "Grammar Drill",
      url: siteUrl,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: ["en", "id"],
      isAccessibleForFree: true,
      creator: { "@id": creator["@id"] },
    },
    creator,
  ];

  if (breadcrumbs && breadcrumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    });
  }

  if (learningResourceType) {
    graph.push({
      "@type": "LearningResource",
      "@id": `${pageUrl}#resource`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: locale,
      educationalUse: "practice",
      learningResourceType,
      isAccessibleForFree: true,
      author: { "@id": creator["@id"] },
      isPartOf: { "@id": `${siteUrl}#website` },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
