import { ServiceCard } from "@/components/ui/Cards";
import { SectionHead } from "@/components/ui/Elements";
import type { Heading, Service } from "@/type/section";

export default function MoreServicesSection({ data, services }: { data: Heading; services: Service[] }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => <ServiceCard key={s.slug} service={s} className="min-h-80" />)}
        </div>
      </div>
    </section>
  );
}
