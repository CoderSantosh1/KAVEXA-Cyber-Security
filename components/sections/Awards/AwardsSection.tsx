import { SectionHead } from "@/components/ui/Elements";
import NavIcon from "@/components/common/Header/NavIcon";
import type { PagesData } from "@/type/section";

export default function AwardsSection({ data }: { data: PagesData["awards"]["awards"] }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map(({ year, title, by, description }) => (
            <article key={title} className="reveal glass flex flex-col rounded-3xl p-8">
              <div className="flex items-center justify-between">
                <NavIcon name="star" />
                <span className="glass rounded-full px-3.5 py-1.5 text-xs">{year}</span>
              </div>
              <h3 className="mt-8 font-display text-2xl leading-snug tracking-tight">{title}</h3>
              <p className="mt-2 text-sm text-cyan">{by}</p>
              <p className="mt-3 text-muted">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">{data.note}</p>
      </div>
    </section>
  );
}
