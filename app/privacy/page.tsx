import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PolicyContentSection from "@/components/sections/Legal/PolicyContentSection";
import { pages } from "@/data";

export const metadata: Metadata = pages.privacy.metadata;

export default function PrivacyPage() {
  return (
    <>
      <PageBanner data={pages.privacy.banner} />
      <PolicyContentSection content={pages.privacy.content} />
    </>
  );
}
