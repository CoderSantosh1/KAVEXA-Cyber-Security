import Link from "next/link";
import { ArrowBadge } from "@/components/ui/Elements";
import type { CaseStudy } from "@/type/section";

/** Case studies as wide rows led by their headline number. No photos, so nothing repeats from other sections. */
export default function CaseRows({ items }: { items: CaseStudy[] }) {
  return (
    <ul className="space-y-4">
      {items.map((c) => (
        <li key={c.slug}>
          <Link href={`/work/${c.slug}`} className="reveal group glass grid gap-6 rounded-3xl p-7 transition hover:bg-white/10 md:grid-cols-[minmax(0,15rem)_1fr_auto] md:items-center md:gap-10 lg:p-10">
            <span>
              <span className="bg-brand block bg-clip-text font-display text-6xl font-semibold tracking-tight text-transparent lg:text-7xl">{c.results[0].value}</span>
              <span className="mt-1 block text-sm text-muted">{c.results[0].label}</span>
            </span>
            <span>
              <span className="inline-flex items-center gap-2 text-xs tracking-widest text-white/60 uppercase"><span className="size-1.5 rounded-full bg-cyan" />{c.tag}</span>
              <span className="mt-3 block font-display text-2xl leading-tight tracking-tight lg:text-3xl">{c.title}</span>
              <span className="mt-2 block text-muted">{c.sub}</span>
            </span>
            <ArrowBadge />
          </Link>
        </li>
      ))}
    </ul>
  );
}
