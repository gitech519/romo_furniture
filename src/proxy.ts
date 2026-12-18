import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  CATALOG_IDS,
  CURTAIN_PRODUCT_IDS,
  SOFA_PRODUCT_IDS,
} from "@/data/publishedProducts";

const PRODUCT_PATH = /^\/products\/(sofa|curtains)\/([^/]+)\/?$/;
const CATALOG_PATH = /^\/digital-catalog\/([^/]+)\/?$/;

/**
 * Unknown product / catalog slugs must be real HTTP 404s.
 * The root `loading.tsx` starts streaming with a 200 status before the
 * dynamic layout can call notFound(), so the check runs here, before render.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const productMatch = pathname.match(PRODUCT_PATH);
  if (productMatch) {
    const [, category, id] = productMatch;
    const allowed =
      category === "sofa" ? SOFA_PRODUCT_IDS : CURTAIN_PRODUCT_IDS;

    if (!allowed.includes(id)) {
      return NextResponse.rewrite(new URL("/_not-found", request.url), {
        status: 404,
      });
    }
  }

  const catalogMatch = pathname.match(CATALOG_PATH);
  if (catalogMatch) {
    const [, id] = catalogMatch;

    if (!CATALOG_IDS.includes(id)) {
      return NextResponse.rewrite(new URL("/_not-found", request.url), {
        status: 404,
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/products/:path*", "/digital-catalog/:path*"],
};
