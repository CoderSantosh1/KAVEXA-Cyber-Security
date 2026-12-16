import { Cover, SectionHead } from "@/components/ui/Elements";
import type { WhyUsData } from "@/type/section";

/** A sticky photo beside a numbered list, so it reads differently from the card grids around it. */
export default function WhyUsSection({ data }: { data: WhyUsData }) {
  return (
    <section className="relative isolate py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="reveal relative isolate min-h-96 overflow-hidden rounded-3xl lg:sticky lg:top-8 lg:h-[640px] lg:self-start">
          <Cover src={data.image} alt={data.imageAlt} sizes="(min-width:1024px) 45vw, 100vw" className="-z-10" />
          <span className="glass absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"><span className="size-2 rounded-full bg-emerald-400" />{data.status}</span>
        </div>
        <div>
          <SectionHead eyebrow={data.eyebrow} title={data.title} />
          <p className="-mt-4 mb-8 max-w-md leading-relaxed text-muted">{data.description}</p>
          <ol className="border-t border-white/12">
            {data.reasons.map(({ title, description }, i) => (
              <li key={title} className="reveal group flex gap-6 border-b border-white/12 py-8 lg:gap-10">
                <span aria-hidden className="bg-brand bg-clip-text font-display text-4xl font-semibold text-transparent lg:text-5xl">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl tracking-tight lg:text-3xl">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
