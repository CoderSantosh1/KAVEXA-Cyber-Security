import { Cover } from "@/components/ui/Elements";
import ParticleField from "@/components/ui/ParticleField";
import type { StatsData } from "@/type/section";

export default function StatsSection({ data }: { data: StatsData }) {
  return (
    <section className="relative isolate flex min-h-[520px] items-center py-20 lg:min-h-[660px]">
      <Cover src={data.image} className="-z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-ink/60 via-ink/20 to-ink/60" />
      <ParticleField className="-z-10 inset-x-0 bottom-0 h-2/3 opacity-70" />
      <div className="shell text-center">
        <h2 className="h-lg lg:text-[4rem]">{data.title}</h2>
        <dl className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {data.items.map(({ value: n, label: l }) => (
            <div key={l} className="reveal glass flex flex-col-reverse rounded-3xl px-3 py-8">
              <dt className="mt-2 text-sm text-white/65">{l}</dt>
              <dd className="font-display text-3xl sm:text-5xl">{n}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
