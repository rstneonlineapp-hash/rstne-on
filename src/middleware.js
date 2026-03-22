import { NextResponse } from "next/server";

export const config = {
  matcher: "/integrations/:path*",
};

export function middleware(request) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-createxyz-project-id", "46c94d0a-4231-420a-a48c-928c7e61c643");
  requestHeaders.set("x-createxyz-project-group-id", "1cc8d6c6-2942-4731-8231-a67cb3189c08");


  request.nextUrl.href = `https://www.anything.com/${request.nextUrl.pathname}`;

  return NextResponse.rewrite(request.nextUrl, {
    request: {
      headers: requestHeaders,
    },
  });
}