import { NextResponse } from "next/server";

// WordPress の管理画面や API への古いアクセスには 410（もう無い）を返す。
// matcher に当たるパスだけで動くので、記事ページの配信には影響しない
export function proxy() {
  return new NextResponse("Gone", { status: 410 });
}

export const config = {
  matcher: ["/wp-admin/:path*", "/wp-login.php", "/xmlrpc.php", "/wp-json/:path*", "/comments/feed/:path*"],
};
