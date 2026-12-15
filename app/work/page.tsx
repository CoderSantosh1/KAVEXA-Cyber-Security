import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CaseListSection from "@/components/sections/Work/CaseListSection";
import StatsSection from "@/components/sections/Stats/StatsSection";
import TestimonialsSection from "@/components/sections/Testimonials/TestimonialsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { collections, pages, sections } from "@/data";

export const metadata: Metadata = pages.work.metadata;

export default function WorkPage() {
  return (
    <>
      <PageBanner data={pages.work.banner} />
      <CaseListSection items={collections.caseStudies} />
      <StatsSection data={sections.stats} />
      <TestimonialsSection data={sections.testimonials} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
