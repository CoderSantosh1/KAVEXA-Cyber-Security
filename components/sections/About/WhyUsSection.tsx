import { Cover, SectionHead } from "@/components/ui/Elements";
import type { WhyUsData } from "@/type/section";

export default function WhyUsSection({ data }: { data: WhyUsData }) {
  return (
    <section className="relative isolate overflow-hidden py-20 lg:py-28">
      <div aria-hidden className="absolute -right-32 -top-32 -z-10 size-[620px] rounded-full bg-violet/25 blur-[170px]" />
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title}>{data.description}</SectionHead>
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="reveal relative isolate min-h-96 overflow-hidden rounded-3xl lg:row-span-2">
            <Cover src={data.image} alt={data.imageAlt} sizes="(min-width:1024px) 45vw, 100vw" className="-z-10" />
            <span className="glass absolute left-6 top-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"><span className="size-2 rounded-full bg-emerald-400" />{data.status}</span>
            <div className="glass absolute bottom-6 left-6 right-6 rounded-2xl p-6 sm:right-auto">
              <p className="font-display text-5xl">{data.highlight.value}</p>
              <p className="mt-1 text-sm text-white/70">{data.highlight.label}</p>
            </div>
          </div>
          {data.reasons.map(({ title: t, description: d }, i) => (
            <article key={t} className={`reveal flex min-h-64 flex-col justify-between gap-10 rounded-3xl p-7 lg:min-h-[296px] ${i === 0 ? "bg-brand" : "glass"}`}>
              <span className={`grid size-11 place-items-center rounded-full text-sm font-semibold ${i === 0 ? "bg-white text-blue" : "bg-brand"}`}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-2xl tracking-tight">{t}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? "text-white/80" : "text-muted"}`}>{d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
