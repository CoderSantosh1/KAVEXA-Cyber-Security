import { Button, Cover, Lines, SectionHead } from "@/components/ui/Elements";
import type { GalleryData } from "@/type/section";

export default function GallerySection({ data, action = true }: { data: GalleryData; action?: boolean }) {
  return (
    <section className="py-20 lg:py-24">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} size="h-xl" title={<Lines lines={data.titleLines} />} action={action ? <Button href={data.button.url} variant="ghost" className="w-fit">{data.button.label}</Button> : undefined} />
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="reveal relative min-h-80 overflow-hidden rounded-3xl lg:min-h-[640px]">
            <Cover src={data.main.image} alt={data.main.alt} sizes="(min-width:1024px) 50vw, 100vw" />
            <span className="glass absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"><span className="size-2 rounded-full bg-cyan" />{data.location}</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="reveal relative min-h-64 overflow-hidden rounded-3xl sm:col-span-2"><Cover src={data.wide.image} alt={data.wide.alt} sizes="(min-width:1024px) 50vw, 100vw" /></div>
            <div className="reveal relative min-h-64 overflow-hidden rounded-3xl"><Cover src={data.small.image} alt={data.small.alt} sizes="(min-width:1024px) 25vw, 50vw" /></div>
            <div className="reveal bg-brand flex min-h-64 flex-col justify-between rounded-3xl p-7">
              <p data-count className="font-display text-6xl">{data.stat.value}</p>
              <p className="text-white/85">{data.stat.label}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
