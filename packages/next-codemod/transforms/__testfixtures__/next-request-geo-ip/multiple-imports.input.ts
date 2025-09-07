
import Link from "next/link";

import type { NextRequest } from "next/server";
import Script from "next/script";
import { notFound } from "next/navigation";
import { NextResponse } from "next/server";

export function GET(request: NextRequest) {
  const geo = request.geo
  const ip = request.ip
  return NextResponse.json({ geo, ip })
}
