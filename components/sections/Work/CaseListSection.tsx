import CaseRows from "./CaseRows";
import type { CaseStudy } from "@/type/section";

export default function CaseListSection({ items }: { items: CaseStudy[] }) {
  return (
    <section className="py-20">
      <div className="shell"><CaseRows items={items} /></div>
    </section>
  );
}
