import { Button, SectionHead } from "@/components/ui/Elements";
import type { PagesData } from "@/type/section";

export default function BecomePartnerSection({ data }: { data: PagesData["partners"]["become"] }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} action={<Button href={data.button.url}>{data.button.label}</Button>} />
        <div className="grid gap-5 md:grid-cols-3">
          {data.items.map(({ title, description }) => (
            <article key={title} className="reveal glass rounded-3xl p-8">
              <h3 className="font-display text-2xl tracking-tight">{title}</h3>
              <p className="mt-3 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
