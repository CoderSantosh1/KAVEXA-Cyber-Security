import { Cover, Lines, SectionHead, Shade } from "@/components/ui/Elements";
import { Star } from "@/components/ui/Icons";
import type { TestimonialsData } from "@/type/section";

export default function TestimonialsSection({ data }: { data: TestimonialsData }) {
  return (
    <section className="py-20 lg:py-24">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} size="h-xl" title={<Lines lines={data.titleLines} />} />
        <div className="grid gap-5 md:grid-cols-3">
          {data.items.map(({ quote, name, role, image }) => (
            <figure key={name} className="reveal relative isolate flex min-h-[480px] flex-col justify-end overflow-hidden rounded-3xl p-6 lg:min-h-[580px]">
              <Cover src={image} alt={name} sizes="(min-width:768px) 33vw, 100vw" className="-z-20 object-top" />
              <span className="absolute inset-0 -z-10"><Shade /></span>
              <span role="img" aria-label="5 out of 5 stars" className="mb-4 flex gap-1 text-amber-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</span>
              <blockquote className="font-display text-2xl leading-snug tracking-tight">{quote}</blockquote>
              <figcaption className="mt-4 text-sm"><span className="block font-semibold">{name}</span><span className="text-white/60">{role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
