import FaqAccordion from "./FaqAccordion";
import { Button, Cover, Eyebrow, Lines, Shade } from "@/components/ui/Elements";
import type { FaqData, FaqItem } from "@/type/section";

export default function FaqSection({ data, faqs }: { data: FaqData; faqs: FaqItem[] }) {
  return (
    <section className="relative isolate overflow-hidden py-20 lg:py-24">
      <div aria-hidden className="absolute -left-52 top-1/3 -z-10 size-[520px] rounded-full bg-blue/20 blur-[160px]" />
      <div aria-hidden className="absolute -right-52 top-0 -z-10 size-[520px] rounded-full bg-violet/20 blur-[160px]" />
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.65fr] lg:gap-16">
        <div>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="h-lg mt-5"><Lines lines={data.titleLines} /></h2>
          <p className="mt-6 text-muted">{data.description}</p>
          <div className="relative isolate mt-8 flex min-h-80 flex-col justify-between gap-16 overflow-hidden rounded-3xl p-6">
            {/* <Cover src={data.image} sizes="(min-width:1024px) 35vw, 100vw" className="-z-20" /> */}
            {/* <span className="absolute inset-0 -z-10"><Shade /></span> */}
            <Button href={data.button.url} className="w-fit">{data.button.label}</Button>
            {/* <div><p className="font-display text-2xl">{data.cardTitle}</p><p className="mt-1 text-sm text-white/65">{data.cardText}</p></div> */}
          </div>
        </div>
        <FaqAccordion faqs={faqs} />
      </div>
    </section>
  );
}
