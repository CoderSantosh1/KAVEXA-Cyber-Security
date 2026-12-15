import ResponseTile from "./ResponseTile";
import { ServiceCard } from "@/components/ui/Cards";
import type { Figure, Service } from "@/type/section";

export default function ServicesGridSection({ services, tile }: { services: Service[]; tile: Figure }) {
  return (
    <section className="py-20">
      <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => <ServiceCard key={s.slug} service={s} className="min-h-[420px]" />)}
        <div className="grid md:col-span-2"><ResponseTile data={tile} /></div>
      </div>
    </section>
  );
}
