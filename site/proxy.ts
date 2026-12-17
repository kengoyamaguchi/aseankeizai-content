import { NextResponse, type NextRequest } from "next/server";
import wpIds from "@/generated/wp-ids.json";

// matcher に当たるパスだけで動くので、記事ページの配信には影響しない
//  - /?p=<WordPress の ID> … 旧サイトの短縮 URL。対応する記事・ページへ 301
//  - WordPress の管理画面・API・コメントフィード … 410（もう無い）
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (pathname === "/") {
    const path = (wpIds as Record<string, string>)[searchParams.get("p") ?? ""];
    if (path) return NextResponse.redirect(new URL(path, request.url), 301);
    return NextResponse.next();
  }
  return new NextResponse("Gone", { status: 410 });
}

export const config = {
  matcher: [
    { source: "/", has: [{ type: "query", key: "p" }] },
    "/wp-admin/:path*",
    "/wp-login.php",
    "/xmlrpc.php",
    "/wp-json/:path*",
    "/comments/feed/:path*",
  ],
};
