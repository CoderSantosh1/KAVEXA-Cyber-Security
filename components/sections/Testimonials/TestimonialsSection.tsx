import { Cover, Lines, SectionHead } from "@/components/ui/Elements";
import { Star } from "@/components/ui/Icons";
import type { TestimonialsData } from "@/type/section";

export default function TestimonialsSection({ data }: { data: TestimonialsData }) {
  return (
    <section className="py-20 lg:py-24">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} size="h-xl" title={<Lines lines={data.titleLines} />} />
        <div className="grid gap-5 md:grid-cols-3">
          {data.items.map(({ quote, name, role, image }) => (
            <figure key={name} className="reveal glass flex flex-col gap-6 rounded-3xl p-7 lg:p-8">
              <span role="img" aria-label="5 out of 5 stars" className="flex gap-1 text-amber-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</span>
              <blockquote className="grow text-lg leading-relaxed text-white/90">{quote}</blockquote>
              <figcaption className="flex items-center gap-4 border-t border-white/12 pt-5 text-sm">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-full"><Cover src={image} alt="" sizes="56px" className="object-top" /></span>
                <span><span className="block font-semibold">{name}</span><span className="text-white/60">{role}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
