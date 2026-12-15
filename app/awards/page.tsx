import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import AwardsSection from "@/components/sections/Awards/AwardsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { pages, sections } from "@/data";

export const metadata: Metadata = pages.awards.metadata;

export default function AwardsPage() {
  return (
    <>
      <PageBanner data={pages.awards.banner} />
      <AwardsSection data={pages.awards.awards} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
