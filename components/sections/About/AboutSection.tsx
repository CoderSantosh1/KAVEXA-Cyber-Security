import { Button, Cover, Eyebrow } from "@/components/ui/Elements";
import type { AboutData } from "@/type/section";

export default function AboutSection({ data, action = true }: { data: AboutData; action?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden py-20 lg:py-24">
      <div aria-hidden className="absolute -right-40 top-1/4 -z-10 size-[640px] rounded-full bg-violet/20 blur-[160px]" />
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal relative mx-auto aspect-[58/61] w-full max-w-[580px]">
          <div className="absolute left-0 top-0 h-[80%] w-[70%] overflow-hidden rounded-3xl">
            <Cover src={data.image} alt={data.imageAlt} sizes="(min-width:1024px) 30vw, 70vw" />
          </div>
          <div className="absolute bottom-0 right-0 h-[48%] w-[48%] overflow-hidden rounded-3xl border-4 border-ink">
            <Cover src={data.secondImage} alt={data.secondImageAlt} sizes="(min-width:1024px) 20vw, 48vw" />
          </div>
          <div className="glass absolute bottom-[8%] left-[4%] rounded-2xl px-5 py-4">
            <p className="font-display text-3xl sm:text-4xl">{data.badge.value}</p>
            <p className="text-xs text-white/70 sm:text-sm">{data.badge.label}</p>
          </div>
        </div>
        <div className="reveal">
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="h-lg mt-5">{data.title}</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-muted">{data.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {data.facts.map(({ value: n, label: l }) => (
              <div key={l} className="glass flex flex-col-reverse rounded-2xl p-5 lg:p-6">
                <dt className="mt-1 text-sm text-muted">{l}</dt>
                <dd className="font-display text-3xl lg:text-4xl">{n}</dd>
              </div>
            ))}
          </dl>
          {action && <Button href={data.button.url} className="mt-8">{data.button.label}</Button>}
        </div>
      </div>
    </section>
  );
}
