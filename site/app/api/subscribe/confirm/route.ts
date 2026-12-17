import { NextResponse } from "next/server";
import { readToken, resend, segmentId, topicId } from "@/lib/mail";
import { SITE_URL } from "@/lib/site";

/** 確認メールのリンク。署名と期限を確かめてから Resend に登録する（購読者の Segment に入れ、選んだ配信の Topic を「受け取る」にする） */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const data = readToken(token);
  if (!data) return NextResponse.redirect(`${SITE_URL}/newsletter/?status=expired`, 303);

  const segment = await segmentId();
  const topic = await topicId(data.plan);
  if (!segment || !topic) return NextResponse.redirect(`${SITE_URL}/newsletter/?status=error`, 303);

  const client = resend();
  const created = await client.contacts.create({
    email: data.email,
    unsubscribed: false,
    segments: [{ id: segment }],
    topics: [{ id: topic, subscription: "opt_in" }],
  });
  if (created.error) {
    // 既に登録済み（以前に配信停止した人や、もう一方の配信を受け取っている人を含む）なら、配信を再開して足す
    const updated = await client.contacts.update({ email: data.email, unsubscribed: false });
    const added = await client.contacts.segments.add({ email: data.email, segmentId: segment });
    const topics = await client.contacts.topics.update({ email: data.email, topics: [{ id: topic, subscription: "opt_in" }] });
    if (updated.error || topics.error) {
      console.error("confirm: contact failed", created.error.name, updated.error?.message, topics.error?.message, added.error?.message);
      return NextResponse.redirect(`${SITE_URL}/newsletter/?status=error`, 303);
    }
  }
  return NextResponse.redirect(`${SITE_URL}/newsletter/?status=done`, 303);
}
