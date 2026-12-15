import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import FaqAccordion from "@/components/sections/FAQ/FaqAccordion";
import StatusSection from "@/components/sections/Help/StatusSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { collections, pages, sections } from "@/data";

export const metadata: Metadata = pages.help.metadata;

export default function HelpPage() {
  return (
    <>
      <PageBanner data={pages.help.banner} />
      <section className="py-20"><div className="shell max-w-4xl"><FaqAccordion faqs={collections.faqs} /></div></section>
      <StatusSection data={pages.help.status} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
