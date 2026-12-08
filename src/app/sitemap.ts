import { MetadataRoute } from "next";
import { PLANET_LIST } from "./(routes)/planets/constants";
import { PUBLISHED_GUIDES } from "./(routes)/guides/content";

// Only pages with our own content belong here. /news, /news/[id], /agencies
// and /stations repeat other sites' text, so they are noindexed and left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://space-googles.co.uk";

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/planets",
    "/launch",
    "/crew",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date() }));

  const planetRoutes: MetadataRoute.Sitemap = PLANET_LIST.map((name) => ({
    url: `${baseUrl}/planets/${name}`,
    lastModified: new Date(),
  }));

  const guideRoutes: MetadataRoute.Sitemap =
    PUBLISHED_GUIDES.length > 0
      ? [
          {
            url: `${baseUrl}/guides`,
            lastModified: new Date(
              PUBLISHED_GUIDES.map((g) => g.updatedAt).sort().reverse()[0]
            ),
          },
          ...PUBLISHED_GUIDES.map((g) => ({
            url: `${baseUrl}/guides/${g.slug}`,
            lastModified: new Date(g.updatedAt),
          })),
        ]
      : [];

  return [...staticRoutes, ...planetRoutes, ...guideRoutes];
}
