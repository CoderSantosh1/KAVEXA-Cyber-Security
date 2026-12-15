import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import WhyUsSection from "@/components/sections/About/WhyUsSection";
import CompareSection from "@/components/sections/WhyChoose/CompareSection";
import TestimonialsSection from "@/components/sections/Testimonials/TestimonialsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { pages, sections } from "@/data";

export const metadata: Metadata = pages.whyChoose.metadata;

export default function WhyChoosePage() {
  return (
    <>
      <PageBanner data={pages.whyChoose.banner} />
      <WhyUsSection data={sections.whyUs} />
      <CompareSection data={pages.whyChoose.compare} />
      <TestimonialsSection data={sections.testimonials} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
