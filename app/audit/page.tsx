import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import AuditSection from "@/components/sections/Audit/AuditSection";
import FeatureGridSection from "@/components/sections/Features/FeatureGridSection";
import { common, pages, sections } from "@/data";

export const metadata: Metadata = pages.audit.metadata;

export default function AuditPage() {
  return (
    <>
      <PageBanner data={pages.audit.banner} />
      <AuditSection data={pages.audit} form={sections.leadForm} email={common.contactEmail} />
      <FeatureGridSection data={pages.audit.steps} />
    </>
  );
}
