import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import MembersSection from "@/components/sections/Team/MembersSection";
import TeamsGridSection from "@/components/sections/Team/TeamsGridSection";
import GallerySection from "@/components/sections/Gallery/GallerySection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { pages, sections } from "@/data";

export const metadata: Metadata = pages.team.metadata;

export default function TeamPage() {
  return (
    <>
      <PageBanner data={pages.team.banner} />
      <MembersSection data={pages.team.members} members={pages.team.members.items} />
      <TeamsGridSection data={pages.team.teams} />
      <GallerySection data={sections.gallery} action={false} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
