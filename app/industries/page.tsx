import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import IndustryListSection from "@/components/sections/Industries/IndustryListSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { collections, pages, sections } from "@/data";

export const metadata: Metadata = pages.industries.metadata;

export default function IndustriesPage() {
  return (
    <>
      <PageBanner data={pages.industries.banner} />
      <IndustryListSection industries={collections.industries} button={pages.industries.button} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
