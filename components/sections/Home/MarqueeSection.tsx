import type { MarqueeData } from "@/type/section";

export default function MarqueeSection({ data }: { data: MarqueeData }) {
  return (
    <div className="bg-brand overflow-hidden py-6">
      <p className="sr-only">{data.label}: {data.items.join(", ")}</p>
      <div aria-hidden className="flex w-max animate-marquee">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {[...data.items, ...data.items].map((t, i) => (
              <span key={i} className="flex items-center gap-10 pl-10 font-display text-xl font-medium whitespace-nowrap lg:text-2xl">
                {t}<span className="text-base">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
