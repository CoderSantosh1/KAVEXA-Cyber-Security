import { CaseCard } from "@/components/ui/Cards";
import { SectionHead } from "@/components/ui/Elements";
import type { CaseStudy, Heading } from "@/type/section";

export default function MoreCasesSection({ data, items }: { data: Heading; items: CaseStudy[] }) {
  return (
    <section className="py-12">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="grid gap-5 md:grid-cols-2">{items.map((x) => <CaseCard key={x.slug} item={x} className="min-h-80" />)}</div>
      </div>
    </section>
  );
}
