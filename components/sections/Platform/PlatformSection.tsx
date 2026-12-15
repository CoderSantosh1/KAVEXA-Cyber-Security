import { Cover, Eyebrow, Lines } from "@/components/ui/Elements";
import type { PlatformData } from "@/type/section";

function Toast({ title, sub, className }: { title: string; sub: string; className: string }) {
  return (
    <div className={`glass absolute hidden items-center gap-3 rounded-2xl p-4 pr-8 shadow-2xl sm:flex ${className}`}>
      <span className="bg-brand grid size-10 place-items-center rounded-full">✓</span>
      <span><span className="block text-sm font-semibold">{title}</span><span className="text-xs text-white/70">{sub}</span></span>
    </div>
  );
}

export default function PlatformSection({ data }: { data: PlatformData }) {
  const [first, second] = data.alerts;
  return (
    <section id="platform" className="py-20 lg:py-24">
      <div className="shell text-center">
        <Eyebrow>{data.eyebrow}</Eyebrow>
        <h2 className="h-xl mt-6 lg:text-[5.25rem]"><Lines lines={data.titleLines} /></h2>
        <div className="reveal relative mx-auto mt-12 max-w-[1200px] rounded-3xl border border-white/15 bg-panel p-2 shadow-[0_0_100px_-20px_rgb(47_107_255/0.45)] sm:p-3">
          <div aria-hidden className="flex gap-2 px-2 pb-3 pt-1"><span className="size-3 rounded-full bg-[#ff5f57]" /><span className="size-3 rounded-full bg-[#febc2e]" /><span className="size-3 rounded-full bg-[#28c840]" /></div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Cover src={data.image} alt={data.imageAlt} sizes="(min-width:1280px) 2360px, 200vw" quality={95} />
          </div>
          <Toast title={first.title} sub={first.description} className="left-6 top-32" />
          <Toast title={second.title} sub={second.description} className="bottom-[30%] right-6" />
        </div>
      </div>
    </section>
  );
}
