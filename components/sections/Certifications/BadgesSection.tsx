import { Eyebrow, SectionHead } from "@/components/ui/Elements";
import { ShieldCheck } from "@/components/ui/Icons";
import type { PagesData } from "@/type/section";

export default function BadgesSection({ data }: { data: PagesData["certifications"]["badges"] }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <ul className="grid gap-5 md:grid-cols-3">
          {data.items.map(({ name, scope, description }) => (
            <li key={name} className="reveal glass rounded-3xl p-8">
              <span className="bg-brand grid size-14 place-items-center rounded-2xl"><ShieldCheck className="size-8" /></span>
              <h3 className="mt-8 font-display text-4xl tracking-tight">{name}</h3>
              <p className="mt-2 text-cyan">{scope}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ul>
        <div className="glass mt-8 rounded-3xl p-6"><Eyebrow>{data.noteLabel}</Eyebrow><p className="mt-3 text-sm text-muted">{data.note}</p></div>
      </div>
    </section>
  );
}
