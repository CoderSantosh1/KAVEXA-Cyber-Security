import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import ContactSection from "@/components/sections/Contact/ContactSection";
import MapSection from "@/components/sections/Contact/MapSection";
import FaqSection from "@/components/sections/FAQ/FaqSection";
import { collections, common, pages, sections } from "@/data";

export const metadata: Metadata = pages.contact.metadata;

export default function ContactPage() {
  return (
    <>
      <PageBanner data={pages.contact.banner} />
      <ContactSection data={pages.contact} form={sections.leadForm} email={common.contactEmail} />
      <MapSection data={pages.contact.map} />
      <FaqSection data={sections.faq} faqs={collections.faqs} />
    </>
  );
}
