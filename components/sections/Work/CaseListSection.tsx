import { CaseCard } from "@/components/ui/Cards";
import type { CaseStudy } from "@/type/section";

export default function CaseListSection({ items }: { items: CaseStudy[] }) {
  return (
    <section className="py-20">
      <div className="shell grid gap-5 lg:grid-cols-3">
        {items.map((c) => <CaseCard key={c.slug} item={c} large className="min-h-[480px]" />)}
      </div>
    </section>
  );
}
