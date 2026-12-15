import { SectionHead } from "@/components/ui/Elements";
import type { PagesData } from "@/type/section";

export default function TeamsGridSection({ data }: { data: PagesData["team"]["teams"] }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map(({ code, name, description }) => (
            <article key={name} className="reveal glass rounded-3xl p-8">
              <span className="bg-brand grid size-16 place-items-center rounded-2xl font-display font-bold">{code}</span>
              <h3 className="mt-10 font-display text-2xl tracking-tight">{name}</h3>
              <p className="mt-3 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
