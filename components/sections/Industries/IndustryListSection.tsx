import { CheckList } from "@/components/ui/CheckList";
import { Button, Cover, Eyebrow } from "@/components/ui/Elements";
import type { Industry, Link } from "@/type/section";

export default function IndustryListSection({ industries, button }: { industries: Industry[]; button: Link }) {
  return (
    <>
      {industries.map((ind, i) => (
        <section key={ind.slug} id={ind.slug} className="scroll-mt-8 py-12 lg:py-16">
          <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={`reveal relative aspect-[4/3] overflow-hidden rounded-3xl ${i % 2 ? "lg:order-2" : ""}`}><Cover src={ind.image} alt={ind.heading} sizes="(min-width:1024px) 50vw, 100vw" /></div>
            <div>
              <Eyebrow>{ind.clients}</Eyebrow>
              <h2 className="h-lg mt-5">{ind.heading}</h2>
              <p className="mt-4 mb-8 leading-relaxed text-muted">{ind.intro}</p>
              <CheckList items={ind.risks} />
              <Button href={button.url} className="mt-8">{button.label}</Button>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
