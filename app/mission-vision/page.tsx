import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import StatementsSection from "@/components/sections/Mission/StatementsSection";
import GoalsSection from "@/components/sections/Mission/GoalsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { pages, sections } from "@/data";

export const metadata: Metadata = pages.missionVision.metadata;

export default function MissionVisionPage() {
  return (
    <>
      <PageBanner data={pages.missionVision.banner} />
      <StatementsSection data={pages.missionVision.statements} />
      <GoalsSection data={pages.missionVision.goals} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
