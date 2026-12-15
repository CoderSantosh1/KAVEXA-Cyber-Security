import { Cover, Eyebrow } from "@/components/ui/Elements";
import { CheckList } from "@/components/ui/CheckList";
import type { PagesData } from "@/type/section";

export default function StatementsSection({ data }: { data: PagesData["missionVision"]["statements"] }) {
  return (
    <>
      {data.items.map((s, i) => (
        <section key={s.eyebrow} className="py-16 lg:py-20">
          <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={`reveal relative isolate min-h-80 overflow-hidden rounded-3xl lg:min-h-[460px] ${i % 2 ? "lg:order-2" : ""}`}>
              <Cover src={s.image} sizes="(min-width:1024px) 50vw, 100vw" />
            </div>
            <div>
              <Eyebrow>{s.eyebrow}</Eyebrow>
              <h2 className="h-lg mt-5">{s.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{s.description}</p>
              <div className="mt-7"><CheckList items={s.points} /></div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
