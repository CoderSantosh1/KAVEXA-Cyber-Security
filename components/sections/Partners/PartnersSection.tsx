import { SectionHead } from "@/components/ui/Elements";
import type { PagesData } from "@/type/section";

export default function PartnersSection({ data }: { data: PagesData["partners"]["partners"] }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map(({ code, name, type, description }) => (
            <article key={name} className="reveal glass rounded-3xl p-8">
              <div className="flex items-center gap-4">
                <span className="bg-brand grid size-14 shrink-0 place-items-center rounded-2xl font-display font-bold">{code}</span>
                <div>
                  <h3 className="font-display text-xl tracking-tight">{name}</h3>
                  <p className="text-sm text-cyan">{type}</p>
                </div>
              </div>
              <p className="mt-6 text-muted">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">{data.note}</p>
      </div>
    </section>
  );
}
