import type { Metadata } from "next";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import GallerySection from "@/components/sections/Gallery/GallerySection";
import GalleryGridSection from "@/components/sections/Gallery/GalleryGridSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { pages, sections } from "@/data";

export const metadata: Metadata = pages.gallery.metadata;

export default function GalleryPage() {
  return (
    <>
      <PageBanner data={pages.gallery.banner} />
      <GallerySection data={sections.gallery} />
      <GalleryGridSection images={pages.gallery.images} alt={pages.gallery.imageAlt} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
