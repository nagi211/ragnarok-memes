import { NextResponse, type NextRequest } from "next/server";

// Gates the dashboard only — the cron route has its own CRON_SECRET bearer
// check and must stay reachable by Vercel Cron, not a browser cookie.
export function proxy(request: NextRequest) {
  const authed = request.cookies.get("rm_auth")?.value === process.env.DASHBOARD_PASSWORD;
  if (!authed) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
