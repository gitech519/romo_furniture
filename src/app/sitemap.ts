import type { MetadataRoute } from "next";
import { CATALOG_IDS, SOFA_PRODUCT_IDS } from "@/data/publishedProducts";

const BASE_URL = "https://www.romofurnishers.com";

/* Main website pages */
const STATIC_ROUTES = [
  "/",
  "/about",
  "/contact",
  "/showroom",
  "/digital-catalog",
  "/products/sofa",
  "/products/curtains",
  "/privacy-policy",
  "/sofa-fabric-lahore",
  "/sofa-fabric-karachi",
  "/furnishing-fabric-islamabad-rawalpindi",
];

export default function sitemap(): MetadataRoute.Sitemap {
  /* Primary product URLs only — curtain /mosha-velvet canonicalizes to the sofa page */
  const sofaRoutes = SOFA_PRODUCT_IDS.map((id) => `/products/sofa/${id}`);

  /* Published catalog detail URLs */
  const catalogRoutes = CATALOG_IDS.map((id) => `/digital-catalog/${id}`);

  const allRoutes = [...STATIC_ROUTES, ...sofaRoutes, ...catalogRoutes];

  return allRoutes.map((route) => ({
    url: route === "/" ? `${BASE_URL}/` : `${BASE_URL}${route}`,
  }));
}
