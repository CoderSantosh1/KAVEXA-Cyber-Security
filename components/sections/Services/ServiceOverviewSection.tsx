import { Cover, Eyebrow } from "@/components/ui/Elements";
import type { Heading, Service } from "@/type/section";

export default function ServiceOverviewSection({ data, service }: { data: Heading; service: Service }) {
  return (
    <section className="py-20">
      <div className="shell grid items-center gap-12 lg:grid-cols-2">
        <div><Eyebrow>{data.eyebrow}</Eyebrow><h2 className="h-lg mt-5">{data.title}</h2><p className="mt-6 text-lg leading-relaxed text-muted">{service.intro}</p></div>
        <div className="reveal relative aspect-[4/3] overflow-hidden rounded-3xl"><Cover src={service.image} alt={service.title} sizes="(min-width:1024px) 50vw, 100vw" /></div>
      </div>
    </section>
  );
}
