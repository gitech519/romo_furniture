
import type { MetadataRoute } from "next";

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
];

/* Published product IDs only */
const PUBLISHED_PRODUCT_IDS = {
  sofa: ["mosha-velvet"],
  curtains: ["mosha-velvet"],
  catalogs: ["105"],
};

export default function sitemap(): MetadataRoute.Sitemap {
  /* Generate sofa product URLs */
  const sofaRoutes = PUBLISHED_PRODUCT_IDS.sofa.map(
    (id) => `/products/sofa/${id}`
  );

  /* Generate curtain product URLs */
  const curtainRoutes = PUBLISHED_PRODUCT_IDS.curtains.map(
    (id) => `/products/curtains/${id}`
  );

  /* Generate catalog detail URLs */
  const catalogRoutes = PUBLISHED_PRODUCT_IDS.catalogs.map(
    (id) => `/digital-catalog/${id}`
  );

  const allRoutes = [
    ...STATIC_ROUTES,
    ...sofaRoutes,
    ...curtainRoutes,
    ...catalogRoutes,
  ];

  return allRoutes.map((route) => ({
    url: route === "/" ? `${BASE_URL}/` : `${BASE_URL}${route}`,
  }));
}
