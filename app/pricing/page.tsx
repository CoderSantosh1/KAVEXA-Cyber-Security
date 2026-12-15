import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PlansSection from "@/components/sections/Pricing/PlansSection";
import FaqSection from "@/components/sections/FAQ/FaqSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { collections, pages, sections } from "@/data";

export const metadata: Metadata = pages.pricing.metadata;

export default function PricingPage() {
  return (
    <>
      <PageBanner data={pages.pricing.banner} />
      <PlansSection data={pages.pricing} />
      <FaqSection data={sections.faq} faqs={collections.faqs} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
