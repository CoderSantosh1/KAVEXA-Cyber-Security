import { Button, Cover, Lines } from "@/components/ui/Elements";
import ParticleField from "@/components/ui/ParticleField";
import type { CtaData } from "@/type/section";

export default function CtaBanner({ data }: { data: CtaData }) {
  return (
    <section className="px-3 py-12 sm:px-6">
      <div className="reveal relative isolate overflow-hidden rounded-4xl border border-white/10 px-5 py-28 text-center lg:py-44">
        <Cover src={data.image} className="-z-20" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/40" />
        <ParticleField className="-z-10 inset-0 opacity-80" />
        <h2 className="h-xl lg:text-[5.75rem]"><Lines lines={data.titleLines} /></h2>
        <p className="mt-6 text-lg text-white/70">{data.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={data.primaryButton.url}>{data.primaryButton.label}</Button>
          <Button href={data.secondaryButton.url} variant="ghost">{data.secondaryButton.label}</Button>
        </div>
      </div>
    </section>
  );
}
