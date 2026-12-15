import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PolicyContentSection from "@/components/sections/Legal/PolicyContentSection";
import { pages } from "@/data";

export const metadata: Metadata = pages.terms.metadata;

export default function TermsPage() {
  return (
    <>
      <PageBanner data={pages.terms.banner} />
      <PolicyContentSection content={pages.terms.content} />
    </>
  );
}
