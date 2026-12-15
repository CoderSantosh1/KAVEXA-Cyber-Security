import { Cover } from "@/components/ui/Elements";
import ParticleField from "@/components/ui/ParticleField";
import Words from "@/components/ui/Words";
import type { HeroData } from "@/type/section";

export default function HomeHero({ data }: { data: HeroData }) {
  const [first, second] = data.titleLines;
  const { bars } = data.counter;
  return (
    <section className="relative isolate flex min-h-[max(720px,100svh)] items-end overflow-hidden pt-32 lg:min-h-[980px]">
      <Cover src={data.image} alt={data.imageAlt} priority className="hero-image -z-20 object-[72%_top]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink from-8% via-ink/40 via-45% to-transparent" />
      <ParticleField variant="globe" className="-z-10 inset-y-0 right-0 w-full opacity-45 lg:w-[62%] lg:opacity-90" />
      <div className="shell stagger flex flex-col gap-10 pb-16 lg:pb-28 min-[1340px]:flex-row min-[1340px]:items-end min-[1340px]:justify-between">
        <div>
          <p className="glass mb-10 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px]"><span className="size-2 rounded-full bg-cyan shadow-[0_0_10px_var(--color-cyan)]" />{data.badge}</p>
          <h1 className="h-hero"><Words text={first} delay={0.15} /><br /><span className="sm:whitespace-nowrap"><Words text={second} delay={0.35} /></span></h1>
          <p className="mt-8 text-lg text-white/75 lg:text-xl">{data.description}</p>
        </div>
        <div className="w-full max-w-[300px] shrink-0">
        <div className="glass float rounded-3xl p-6">
          <p className="text-sm text-white/60">{data.counter.label}</p>
          <p data-count className="mt-3 font-display text-4xl font-semibold">{data.counter.value}</p>
          <div aria-hidden className="hero-bars mt-5 flex h-16 items-end gap-1.5">
            {bars.map((h, i) => <span key={i} style={{ height: `${h}%`, animationDelay: `${0.5 + i * 0.06}s` }} className={`flex-1 rounded-sm ${i >= bars.length - 3 ? "bg-brand" : "bg-white/20"}`} />)}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
