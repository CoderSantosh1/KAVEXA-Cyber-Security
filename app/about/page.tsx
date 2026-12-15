import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import AboutSection from "@/components/sections/About/AboutSection";
import FeatureGridSection from "@/components/sections/Features/FeatureGridSection";
import StatsSection from "@/components/sections/Stats/StatsSection";
import WhyUsSection from "@/components/sections/About/WhyUsSection";
import TestimonialsSection from "@/components/sections/Testimonials/TestimonialsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { pages, sections } from "@/data";

export const metadata: Metadata = pages.about.metadata;

export default function AboutPage() {
  return (
    <>
      <PageBanner data={pages.about.banner} />
      <AboutSection data={sections.about} action={false} />
      <FeatureGridSection data={pages.about.values} />
      <StatsSection data={sections.stats} />
      <WhyUsSection data={sections.whyUs} />
      <TestimonialsSection data={sections.testimonials} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
