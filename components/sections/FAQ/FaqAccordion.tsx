import type { FaqItem } from "@/type/section";

/** Native <details> accordion: keyboard friendly, no client JavaScript. */
export default function FaqAccordion({ faqs, open = 0 }: { faqs: FaqItem[]; open?: number }) {
  return (
    <div className="space-y-4">
      {faqs.map(({ question: q, answer: a }, i) => (
        <details key={q} name="faq" open={i === open} className="group glass rounded-2xl open:border-violet/40 open:bg-violet/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-6 font-display text-lg [&::-webkit-details-marker]:hidden">
            {q}
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-xl leading-none group-open:bg-brand">
              <span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <p className="px-6 pb-6 pr-16 leading-relaxed text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}
