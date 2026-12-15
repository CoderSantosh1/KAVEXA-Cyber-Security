import AboutSection from "@/components/sections/About/AboutSection";
import HomeHero from "@/components/sections/Home/HomeHero";
import MarqueeSection from "@/components/sections/Home/MarqueeSection";
import HomeServicesSection from "@/components/sections/Home/HomeServicesSection";
import StatsSection from "@/components/sections/Stats/StatsSection";
import WhyUsSection from "@/components/sections/About/WhyUsSection";
import PlatformSection from "@/components/sections/Platform/PlatformSection";
import IndustriesSection from "@/components/sections/Home/IndustriesSection";
import LatestWorkSection from "@/components/sections/Home/LatestWorkSection";
import GallerySection from "@/components/sections/Gallery/GallerySection";
import TestimonialsSection from "@/components/sections/Testimonials/TestimonialsSection";
import FaqSection from "@/components/sections/FAQ/FaqSection";
import LatestInsightsSection from "@/components/sections/Home/LatestInsightsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import { collections, pages, sections } from "@/data";

export default function HomePage() {
  const { hero, services, industries, work, insights } = pages.home;

  return (
    <>
      <HomeHero data={hero} />
      <MarqueeSection data={sections.marquee} />
      <AboutSection data={sections.about} />
      <HomeServicesSection data={services} services={collections.services} tile={sections.responseTile} />
      <StatsSection data={sections.stats} />
      <WhyUsSection data={sections.whyUs} />
      <PlatformSection data={sections.platform} />
      <IndustriesSection data={industries} industries={collections.industries.filter((i) => i.showOnHome)} />
      <LatestWorkSection data={work} items={collections.caseStudies} />
      <GallerySection data={sections.gallery} />
      <TestimonialsSection data={sections.testimonials} />
      <FaqSection data={sections.faq} faqs={collections.faqs} />
      <LatestInsightsSection data={insights} posts={collections.posts} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
