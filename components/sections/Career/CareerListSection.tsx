import { ArrowBadge, SectionHead } from "@/components/ui/Elements";
import type { PagesData } from "@/type/section";

export default function CareerListSection({ data, email }: { data: PagesData["careers"]["roles"]; email: string }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <ul className="space-y-4">
          {data.items.map(({ title, details }) => (
            <li key={title}>
              <a href={`mailto:${email}?subject=${encodeURIComponent(`${data.subjectPrefix}: ${title}`)}`} className="reveal group glass flex items-center justify-between gap-4 rounded-3xl p-6 lg:px-8">
                <span><span className="block font-display text-xl lg:text-2xl">{title}</span><span className="text-sm text-muted">{details}</span></span>
                <ArrowBadge />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
