import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PostListSection from "@/components/sections/Insights/PostListSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { collections, pages, sections } from "@/data";

export const metadata: Metadata = pages.insights.metadata;

export default function InsightsPage() {
  return (
    <>
      <PageBanner data={pages.insights.banner} />
      <PostListSection posts={collections.posts} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
