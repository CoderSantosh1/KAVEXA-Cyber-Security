import { ServiceCard } from "@/components/ui/Cards";
import { Button, SectionHead } from "@/components/ui/Elements";
import type { ListingHeading, Service } from "@/type/section";

/** The home page shows the first six services listed in data.json. */
export default function HomeServicesSection({ data, services }: { data: ListingHeading; services: Service[] }) {
  const [threat, cloud, identity, endpoint, pentest, managed] = services;
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} action={<Button href={data.button.url} variant="ghost" className="w-fit">{data.button.label}</Button>} />
        <div className="grid gap-5 lg:grid-cols-[1.47fr_1fr] lg:grid-rows-[263px_263px]">
          <ServiceCard service={threat} large className="min-h-96 lg:row-span-2" />
          <ServiceCard service={cloud} />
          <ServiceCard service={identity} />
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <ServiceCard service={endpoint} className="lg:min-h-[400px]" />
          <ServiceCard service={pentest} className="lg:min-h-[400px]" />
          <ServiceCard service={managed} className="lg:min-h-[400px]" />
        </div>
      </div>
    </section>
  );
}
