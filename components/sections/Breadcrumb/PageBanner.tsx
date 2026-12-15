import { Cover, Eyebrow } from "@/components/ui/Elements";
import Breadcrumbs from "./Breadcrumbs";
import ParticleField from "@/components/ui/ParticleField";
import Words from "@/components/ui/Words";
import type { BannerData } from "@/type/section";

export default function PageBanner({ data, children }: { data: BannerData; children?: React.ReactNode }) {
  return (
    <section className="relative isolate flex min-h-[560px] items-end overflow-hidden pt-32 lg:min-h-[640px]">
      <Cover src={data.image} priority className="hero-image -z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/70 to-ink/40" />
      <ParticleField className="-z-10 inset-x-0 bottom-0 h-3/4 opacity-50" />
      <div className="shell stagger pb-16">
        <div><Breadcrumbs items={data.breadcrumbs} /></div>
        <Eyebrow>{data.eyebrow}</Eyebrow>
        <h1 className="h-xl mt-5 max-w-4xl text-balance"><Words key={data.title} text={data.title} delay={0.15} /></h1>
        {data.intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{data.intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
