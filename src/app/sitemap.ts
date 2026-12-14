import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.romofurnishers.com";

  return [
    { url: baseUrl },
    { url: `${baseUrl}/about` },
    { url: `${baseUrl}/contact` },
    { url: `${baseUrl}/showroom` },
    { url: `${baseUrl}/digital-catalog` },
    { url: `${baseUrl}/products/sofa` },
    { url: `${baseUrl}/products/curtains` },
  ];
}