import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import FiguresSection from "@/components/sections/Stats/FiguresSection";
import MoreCasesSection from "@/components/sections/Work/MoreCasesSection";
import Prose from "@/components/ui/Prose";
import { collections, pages, sections } from "@/data";

const { caseStudies } = collections;
const copy = pages.workDetail;

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return { title: c?.title, description: c?.sub };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <>
      <PageBanner data={{ eyebrow: c.tag, title: c.title, intro: c.sub, image: c.image, breadcrumbs: [copy.parent, { label: c.tag }] }} />
      <FiguresSection items={c.results} />
      <div className="shell max-w-3xl py-16"><Prose sections={[{ heading: copy.challengeTitle, text: c.challenge }, { heading: copy.actionTitle, text: c.action }]} /></div>
      <MoreCasesSection data={copy.more} items={caseStudies.filter((x) => x.slug !== c.slug)} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
