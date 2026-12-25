import type { MetadataRoute } from "next";
import { CATALOG_IDS, CURTAIN_PRODUCT_IDS, SOFA_PRODUCT_IDS } from "@/data/publishedProducts";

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
];

export default function sitemap(): MetadataRoute.Sitemap {
  const sofaRoutes = SOFA_PRODUCT_IDS.map((id) => `/products/sofa/${id}`);
  const curtainRoutes = CURTAIN_PRODUCT_IDS.map((id) => `/products/curtains/${id}`);

  /* Published catalog detail URLs */
  const catalogRoutes = CATALOG_IDS.map((id) => `/digital-catalog/${id}`);

  const allRoutes = [...STATIC_ROUTES, ...sofaRoutes, ...curtainRoutes, ...catalogRoutes];

  return allRoutes.map((route) => ({
    url: route === "/" ? `${BASE_URL}/` : `${BASE_URL}${route}`,
  }));
}
