import { SectionHead } from "@/components/ui/Elements";
import type { PagesData } from "@/type/section";

export default function GoalsSection({ data }: { data: PagesData["missionVision"]["goals"] }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="grid gap-5 md:grid-cols-3">
          {data.items.map(({ year, title, description }) => (
            <article key={year} className="reveal glass rounded-3xl p-8">
              <p className="bg-brand bg-clip-text font-display text-5xl font-bold text-transparent">{year}</p>
              <h3 className="mt-8 font-display text-2xl tracking-tight">{title}</h3>
              <p className="mt-3 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
