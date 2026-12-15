import Link from "next/link";
import { ArrowBadge, Cover, Shade } from "./Elements";
import type { CaseStudy, Post, Service } from "@/type/section";

type Look = { className?: string; large?: boolean };

export function ServiceCard({ service, className = "", large = false }: { service: Service } & Look) {
  return (
    <Link href={`/services/${service.slug}`} className={`reveal group relative isolate flex min-h-64 items-end overflow-hidden rounded-3xl p-6 lg:p-8 ${className}`}>
      <Cover src={service.image} sizes={large ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 35vw, 100vw"} className="-z-20 transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute inset-0 -z-10"><Shade /></span>
      <span className="flex w-full items-end justify-between gap-4">
        <span>
          <span className={`block font-display tracking-tight ${large ? "max-w-md text-3xl leading-tight lg:text-[2.75rem]" : "text-2xl"}`}>{service.title}</span>
          <span className="mt-2 block text-sm text-white/65">{service.short}</span>
        </span>
        <ArrowBadge />
      </span>
    </Link>
  );
}

export function CaseCard({ item, className = "", large = false }: { item: CaseStudy } & Look) {
  return (
    <Link href={`/work/${item.slug}`} className={`reveal group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl p-6 lg:p-8 ${className}`}>
      <Cover src={item.image} sizes="(min-width:1024px) 55vw, 100vw" className="-z-20 transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute inset-0 -z-10"><Shade /></span>
      <ArrowBadge className="absolute right-5 top-5" />
      <span className="glass mb-3 inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs"><span className="size-1.5 rounded-full bg-cyan" />{item.tag}</span>
      <span className={`font-display tracking-tight ${large ? "max-w-md text-3xl leading-tight" : "text-xl lg:text-2xl"}`}>{item.title}</span>
      {large && item.sub && <span className="mt-2 text-sm text-white/65">{item.sub}</span>}
    </Link>
  );
}

export function PostCard({ post, className = "", large = false }: { post: Post } & Look) {
  return (
    <Link href={`/insights/${post.slug}`} className={`reveal group relative isolate flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl p-5 lg:p-6 ${className}`}>
      <Cover src={post.image} sizes={large ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 22vw, 100vw"} className="-z-20 transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute inset-0 -z-10"><Shade /></span>
      <span className="glass inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs"><span className="size-1.5 rounded-full bg-cyan" />{post.tag}</span>
      <span>
        <span className={`block font-display leading-snug tracking-tight ${large ? "text-2xl lg:text-3xl" : "text-lg"}`}>{post.title}</span>
        <span className="mt-3 block text-xs text-white/65">{post.date} · {post.time} · {post.read}</span>
      </span>
    </Link>
  );
}
