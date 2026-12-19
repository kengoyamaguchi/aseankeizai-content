import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { canRegister, cookieOptions, READER_COOKIE, readerCookie, readLoginToken, readReader, registerReader } from "@/lib/novel-auth";

/** ログイン用リンク。署名と期限を確かめ、Resend に登録してから Cookie を渡し、読んでいたページへ戻す */
export async function GET(request: Request) {
  // 戻り先はこのサイトの中だけ（本番でもプレビューでも、開いたサイトのまま）
  const to = (path: string) => new URL(path, request.url);
  const link = readLoginToken(new URL(request.url).searchParams.get("token") ?? "");
  if (!link) return NextResponse.redirect(to("/novel/?status=expired"), 303);

  let step: 1 | 2 = 1;
  if (canRegister()) {
    // Resend への記録に失敗しても、リンクを押した人には読ませる（失敗はログに残る）
    try {
      step = (await registerReader(link)).step;
    } catch (e) {
      console.error("novel verify: register failed", e);
    }
  }
  // 同じ端末で既に3つの質問に答えていれば、それを引き継ぐ
  const current = readReader((await cookies()).get(READER_COOKIE)?.value);
  if (current?.email === link.email && current.step === 2) step = 2;

  const res = NextResponse.redirect(to(`${link.returnTo}?login=1#novel-body`), 303);
  res.cookies.set(READER_COOKIE, readerCookie({ email: link.email, step }), cookieOptions);
  return res;
}
