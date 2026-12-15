import { SectionHead } from "@/components/ui/Elements";
import type { Heading, TitledText } from "@/type/section";

export default function FeatureGridSection({ data }: { data: Heading & { items: TitledText[] } }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, i) => (
            <article key={item.title} className="reveal glass flex min-h-60 flex-col justify-between gap-8 rounded-3xl p-7">
              <span className="bg-brand grid size-11 place-items-center rounded-full text-sm font-semibold">{String(i + 1).padStart(2, "0")}</span>
              <div><h3 className="font-display text-xl tracking-tight">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
