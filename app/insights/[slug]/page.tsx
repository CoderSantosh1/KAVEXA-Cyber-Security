import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import MorePostsSection from "@/components/sections/Insights/MorePostsSection";
import Prose from "@/components/ui/Prose";
import { collections, pages, sections } from "@/data";

const { posts } = collections;
const copy = pages.insightDetail;

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.excerpt };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <PageBanner data={{ eyebrow: p.tag, title: p.title, intro: p.excerpt, image: p.image, breadcrumbs: [copy.parent, { label: p.tag }] }}>
        <p className="text-sm text-white/60">{p.date} · {p.time} · {p.read}</p>
      </PageBanner>
      <article className="shell max-w-3xl py-16"><Prose sections={p.body} /></article>
      <MorePostsSection data={copy.more} posts={posts.filter((x) => x.slug !== p.slug)} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
