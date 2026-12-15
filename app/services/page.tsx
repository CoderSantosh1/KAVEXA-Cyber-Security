import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import ServicesGridSection from "@/components/sections/Services/ServicesGridSection";
import PlatformSection from "@/components/sections/Platform/PlatformSection";
import FaqSection from "@/components/sections/FAQ/FaqSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { collections, pages, sections } from "@/data";

export const metadata: Metadata = pages.services.metadata;

export default function ServicesPage() {
  return (
    <>
      <PageBanner data={pages.services.banner} />
      <ServicesGridSection services={collections.services} tile={sections.responseTile} />
      <PlatformSection data={sections.platform} />
      <FaqSection data={sections.faq} faqs={collections.faqs} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
