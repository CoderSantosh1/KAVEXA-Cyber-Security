import { SectionHead } from "@/components/ui/Elements";
import type { PagesData } from "@/type/section";

export default function StatusSection({ data }: { data: PagesData["help"]["status"] }) {
  return (
    <section id="status" className="scroll-mt-8 py-12">
      <div className="shell max-w-4xl">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <ul className="glass divide-y divide-white/10 rounded-3xl px-6">
          {data.systems.map((s) => <li key={s} className="flex justify-between gap-4 py-5">{s}<span className="flex items-center gap-2 text-sm text-emerald-400"><span className="size-2 rounded-full bg-emerald-400" />{data.state}</span></li>)}
        </ul>
        <p className="mt-3 text-sm text-muted">{data.note}</p>
      </div>
    </section>
  );
}
