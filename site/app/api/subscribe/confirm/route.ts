import { NextResponse } from "next/server";
import { readToken, resend, segmentId } from "@/lib/mail";
import { SITE_URL } from "@/lib/site";

/** 確認メールのリンク。署名と期限を確かめてから Resend に登録する */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const data = readToken(token);
  if (!data) return NextResponse.redirect(`${SITE_URL}/newsletter/?status=expired`, 303);

  const id = await segmentId(data.plan);
  if (!id) return NextResponse.redirect(`${SITE_URL}/newsletter/?status=error`, 303);

  const client = resend();
  const created = await client.contacts.create({ email: data.email, unsubscribed: false, segments: [{ id }] });
  if (created.error) {
    // 既に登録済み（以前に配信停止した人を含む）なら、配信を再開して Segment に足す
    const updated = await client.contacts.update({ email: data.email, unsubscribed: false });
    const added = await client.contacts.segments.add({ email: data.email, segmentId: id });
    if (updated.error || added.error) {
      console.error("confirm: contact failed", created.error.name);
      return NextResponse.redirect(`${SITE_URL}/newsletter/?status=error`, 303);
    }
  }
  return NextResponse.redirect(`${SITE_URL}/newsletter/?status=done`, 303);
}
