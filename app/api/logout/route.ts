import { NextResponse, type NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  const res = NextResponse.redirect(url, { status: 303 });
  res.cookies.delete("rm_auth");
  return res;
}
