import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import BadgesSection from "@/components/sections/Certifications/BadgesSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { pages, sections } from "@/data";

export const metadata: Metadata = pages.certifications.metadata;

export default function CertificationsPage() {
  return (
    <>
      <PageBanner data={pages.certifications.banner} />
      <BadgesSection data={pages.certifications.badges} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
