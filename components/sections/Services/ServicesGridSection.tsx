import { ServiceCard } from "@/components/ui/Cards";
import type { Service } from "@/type/section";

export default function ServicesGridSection({ services }: { services: Service[] }) {
  return (
    <section className="py-20">
      <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => <ServiceCard key={s.slug} service={s} className={`min-h-[420px] ${services.length % 3 === 1 && i === services.length - 1 ? "lg:col-span-3" : ""}`} />)}
      </div>
    </section>
  );
}
