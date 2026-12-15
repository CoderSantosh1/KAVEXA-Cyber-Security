import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PartnersSection from "@/components/sections/Partners/PartnersSection";
import BecomePartnerSection from "@/components/sections/Partners/BecomePartnerSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { pages, sections } from "@/data";

export const metadata: Metadata = pages.partners.metadata;

export default function PartnersPage() {
  return (
    <>
      <PageBanner data={pages.partners.banner} />
      <PartnersSection data={pages.partners.partners} />
      <BecomePartnerSection data={pages.partners.become} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
