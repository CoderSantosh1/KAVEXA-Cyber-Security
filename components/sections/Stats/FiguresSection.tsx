import type { Figure } from "@/type/section";

export default function FiguresSection({ items }: { items: Figure[] }) {
  return (
    <dl className="shell grid gap-5 py-10 sm:grid-cols-3">
      {items.map((item, i) => (
        <div key={item.label} className={`reveal flex flex-col-reverse rounded-3xl p-8 ${i === 0 ? "bg-brand" : "glass"}`}>
          <dt className="mt-2 text-sm text-white/75">{item.label}</dt>
          <dd className="font-display text-5xl tracking-tight">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
