import type { NextRequest, NextFetchEvent } from "next/server";
import middleware from "lib/middleware";


export default async function (req: NextRequest, ev: NextFetchEvent) {
  return middleware(req, ev);
}

export const config = {
  
  matcher: ["/", "/((?!api/|_next/|sitecore/api/|-/|[\\w-]+\\.\\w+).*)"],
};
