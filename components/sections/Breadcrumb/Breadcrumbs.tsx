import Link from "next/link";
import type { BannerData } from "@/type/section";

export default function Breadcrumbs({ items }: { items: BannerData["breadcrumbs"] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="glass inline-flex flex-wrap items-center gap-x-1 rounded-full py-1.5 pl-1.5 pr-4 text-sm">
        <li>
          <Link href="/" aria-label="Home" className="bg-brand grid size-8 place-items-center rounded-full transition hover:scale-110">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4"><path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-6h4v6" /></svg>
          </Link>
        </li>
        {items.map(({ label, url }) => (
          <li key={label} className="flex items-center gap-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4 text-cyan/70"><path d="m9 6 6 6-6 6" /></svg>
            {url ? <Link href={url} className="rounded-full px-1.5 text-white/65 transition hover:text-white">{label}</Link> : <span aria-current="page" className="px-1.5 font-medium text-white">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
