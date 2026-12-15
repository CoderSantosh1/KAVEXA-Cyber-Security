"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { Cover, Eyebrow, Shade } from "@/components/ui/Elements";
import type { Heading, Industry } from "@/type/section";

export default function IndustriesSection({ data, industries }: { data: Heading; industries: Industry[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * ((rail.current.firstElementChild as HTMLElement).offsetWidth + 20), behavior: "smooth" });

  return (
    <section className="py-20 lg:py-24">
      <div className="shell">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div><Eyebrow>{data.eyebrow}</Eyebrow><h2 className="h-xl mt-5">{data.title}</h2></div>
          <div className="flex gap-3 xl:hidden">
            <button type="button" aria-label="Previous industry" onClick={() => move(-1)} className="grid size-12 place-items-center rounded-full border border-white/20 hover:bg-white/10"><ArrowLeft /></button>
            <button type="button" aria-label="Next industry" onClick={() => move(1)} className="grid size-12 place-items-center rounded-full bg-white text-ink"><ArrowRight /></button>
          </div>
        </div>
        <ul ref={rail} className="flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {industries.map((i) => (
            <li key={i.slug} className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] xl:w-[calc((100%-60px)/4)]">
              <Link href={`/industries#${i.slug}`} className="group relative isolate flex h-[420px] flex-col justify-end overflow-hidden rounded-3xl p-6 lg:h-[470px]">
                <Cover src={i.image} sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 78vw" className="-z-20 transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 -z-10"><Shade /></span>
                <span className="font-display text-3xl tracking-tight">{i.name}</span>
                <span className="mt-1 text-sm text-white/65">{i.clients}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
