import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import FeatureGridSection from "@/components/sections/Features/FeatureGridSection";
import CareerListSection from "@/components/sections/Career/CareerListSection";
import { common, pages } from "@/data";

export const metadata: Metadata = pages.careers.metadata;

export default function CareersPage() {
  return (
    <>
      <PageBanner data={pages.careers.banner} />
      <FeatureGridSection data={pages.careers.benefits} />
      <CareerListSection data={pages.careers.roles} email={common.contactEmail} />
    </>
  );
}
