import { CheckList } from "@/components/ui/CheckList";
import { Button } from "@/components/ui/Elements";
import type { PagesData } from "@/type/section";

export default function PlansSection({ data }: { data: PagesData["pricing"] }) {
  return (
    <section className="py-20">
      <div className="shell grid gap-5 lg:grid-cols-3">
        {data.plans.map((p) => (
          <article key={p.name} className={`reveal glass flex flex-col rounded-3xl p-8 ${p.featured ? "border-violet!" : ""}`}>
            <h2 className="font-display text-3xl tracking-tight">{p.name}</h2>
            <p className="mt-2 text-muted">{p.audience}</p>
            <p className="mt-8 mb-8 font-display text-4xl tracking-tight">{p.price}</p>
            <CheckList items={p.features} />
            <div className="mt-auto pt-10"><Button href={data.button.url} variant={p.featured ? "primary" : "ghost"} className="w-full justify-between">{data.button.label}</Button></div>
          </article>
        ))}
      </div>
    </section>
  );
}
