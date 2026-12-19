import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { canRegister, cookieOptions, READER_COOKIE, readerCookie, readReader, saveProfile } from "@/lib/novel-auth";
import { INDUSTRIES, NO_PROBLEM, PROBLEMS, ROLES } from "@/lib/novel-profile";

/** ステップ2（3つの質問）。ログインしている人だけ。回答を Resend の連絡先に残し、Cookie を2段目にする */
export async function POST(request: Request) {
  const reader = readReader((await cookies()).get(READER_COOKIE)?.value);
  if (!reader) return NextResponse.json({ error: "先にメール登録をしてください。" }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const picked: string[] = Array.isArray(body.problems) ? body.problems.filter((p: unknown) => (PROBLEMS as readonly unknown[]).includes(p)) : [];
  // 「特になし」はほかと一緒に選べない
  const problems = picked.includes(NO_PROBLEM) ? [NO_PROBLEM] : [...new Set(picked)];
  const industry = (INDUSTRIES as readonly unknown[]).includes(body.industry) ? String(body.industry) : "";
  const role = (ROLES as readonly unknown[]).includes(body.role) ? String(body.role) : "";
  if (problems.length === 0 || !industry || !role) {
    return NextResponse.json({ error: "3つの質問すべてに答えてください。" }, { status: 400 });
  }
  // 保存に失敗しても読ませる（失敗はログに残る。読者を止めないことを優先する）
  if (canRegister()) {
    try {
      if (!(await saveProfile(reader.email, { problems, industry, role }))) console.error("novel profile: not saved", reader.email.split("@")[1]);
    } catch (e) {
      console.error("novel profile: save failed", e);
    }
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(READER_COOKIE, readerCookie({ email: reader.email, step: 2 }), cookieOptions);
  return res;
}
