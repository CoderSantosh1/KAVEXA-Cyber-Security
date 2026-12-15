import { CaseCard } from "@/components/ui/Cards";
import { Button, SectionHead } from "@/components/ui/Elements";
import type { CaseStudy, ListingHeading } from "@/type/section";

export default function LatestWorkSection({ data, items }: { data: ListingHeading; items: CaseStudy[] }) {
  return (
    <section className="relative isolate overflow-hidden py-20 lg:py-24">
      <div aria-hidden className="absolute -left-60 bottom-0 -z-10 size-[560px] rounded-full bg-violet/20 blur-[160px]" />
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} action={<Button href={data.button.url} variant="ghost" className="w-fit">{data.button.label}</Button>} />
        <div className="grid gap-5 lg:grid-cols-[1.47fr_1fr] lg:grid-rows-[278px_278px]">
          <CaseCard item={items[0]} large className="min-h-96 lg:row-span-2" />
          <CaseCard item={items[1]} />
          <CaseCard item={items[2]} />
        </div>
      </div>
    </section>
  );
}
