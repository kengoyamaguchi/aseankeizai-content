import type { Metadata } from "next";
import { HomeList } from "@/components/HomeList";

export const revalidate = 300;
// 初回アクセスで作り、以後5分ごとに作り直す
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ n: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n } = await params;
  return { title: `過去のニュース（${n}ページ目）`, alternates: { canonical: `/page/${n}/` } };
}

export default async function Page({ params }: Props) {
  return <HomeList page={Number((await params).n)} />;
}
