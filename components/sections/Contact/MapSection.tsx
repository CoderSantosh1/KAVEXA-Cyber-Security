import { SectionHead } from "@/components/ui/Elements";
import type { PagesData } from "@/type/section";

export default function MapSection({ data }: { data: PagesData["contact"]["map"] }) {
  return (
    <section className="py-12">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} action={<a href={data.url} target="_blank" rel="noreferrer" className="glass rounded-full px-5 py-2.5 text-sm transition hover:bg-white/15">{data.label} ↗</a>} />
        <div className="glass overflow-hidden rounded-3xl p-2">
          {/* The filter turns Google's light map dark to match the site. */}
          <iframe src={data.src} title={data.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="h-[420px] w-full rounded-2xl border-0 [filter:invert(92%)_hue-rotate(180deg)_saturate(1.2)] lg:h-[520px]" />
        </div>
      </div>
    </section>
  );
}
