import { NextResponse } from "next/server";
import { readUnsubscribeToken, resend, topicId } from "@/lib/mail";
import { removePrefs } from "@/lib/newsletter";
import { SITE_URL } from "@/lib/site";

// ニュースレターの配信停止。メールの末尾のリンクと、メールソフトの「配信停止」ボタン（List-Unsubscribe の1クリック）から来る。
// リンクを開いただけ（GET）では止めない：メールのリンクを自動で開く迷惑メール対策の仕組みが、勝手に止めてしまうため。
// GET は確認の画面に回し、そこでボタンを押す（POST）と止まる。小説のお知らせは止めない。

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  return NextResponse.redirect(`${SITE_URL}/newsletter/?unsubscribe=${encodeURIComponent(token)}`, 303);
}

export async function POST(request: Request) {
  const url = new URL(request.url);
  const type = request.headers.get("content-type") ?? "";
  const form = type.includes("form") ? await request.formData().catch(() => null) : null;
  const oneClick = form?.get("List-Unsubscribe") === "One-Click";
  const token = String(form?.get("token") ?? url.searchParams.get("token") ?? "");
  const email = readUnsubscribeToken(token);
  if (!email) {
    return oneClick ? new Response("invalid", { status: 400 }) : NextResponse.redirect(`${SITE_URL}/newsletter/?status=expired`, 303);
  }

  await removePrefs(email);
  const ids = (await Promise.all([topicId("daily"), topicId("weekly")])).filter((x): x is string => Boolean(x));
  if (ids.length) {
    const { error } = await resend().contacts.topics.update({ email, topics: ids.map((id) => ({ id, subscription: "opt_out" as const })) });
    if (error) console.error("unsubscribe: topics failed", error.name);
  }
  return oneClick ? new Response("ok") : NextResponse.redirect(`${SITE_URL}/newsletter/?status=unsubscribed`, 303);
}
