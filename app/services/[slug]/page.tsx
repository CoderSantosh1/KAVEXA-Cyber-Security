import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import FeatureGridSection from "@/components/sections/Features/FeatureGridSection";
import MoreServicesSection from "@/components/sections/Services/MoreServicesSection";
import ServiceOverviewSection from "@/components/sections/Services/ServiceOverviewSection";
import FiguresSection from "@/components/sections/Stats/FiguresSection";
import { Button } from "@/components/ui/Elements";
import { collections, pages, sections } from "@/data";

const { services } = collections;
const copy = pages.serviceDetail;

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s?.title, description: s?.intro };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const at = services.indexOf(s);
  const more = [1, 2, 3, 4].map((n) => services[(at + n) % services.length]);

  return (
    <>
      <PageBanner data={{ eyebrow: copy.eyebrow, title: s.title, intro: s.short, image: s.image, breadcrumbs: [copy.parent, { label: s.title }] }}>
        <Button href={copy.button.url}>{copy.button.label}</Button>
      </PageBanner>
      <ServiceOverviewSection data={copy.overview} service={s} />
      <FeatureGridSection data={{ ...copy.features, items: s.features }} />
      <FiguresSection items={s.stats} />
      <MoreServicesSection data={copy.more} services={more} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
