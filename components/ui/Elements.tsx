import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "./Icons";

export function Button({ href, children, variant = "primary", className = "" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost"; className?: string }) {
  const skin = variant === "primary" ? "bg-brand shadow-[0_8px_30px_-8px_rgb(80_100_255/0.7)]" : "glass";
  const dot = variant === "primary" ? "bg-white text-ink" : "bg-white/10 text-white";
  return (
    <Link href={href} className={`shine group inline-flex h-14 items-center gap-4 rounded-full py-1.5 pl-6 pr-1.5 text-[15px] font-semibold transition hover:-translate-y-0.5 ${skin} ${className}`}>
      <span className="whitespace-nowrap">{children}</span>
      <span className={`grid size-11 place-items-center rounded-full transition-transform group-hover:rotate-45 ${dot}`}><ArrowUpRight /></span>
    </Link>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] text-white/90">
      <span className="size-2 rounded-full bg-cyan shadow-[0_0_10px_var(--color-cyan)]" />
      {children}
    </span>
  );
}

export function SectionHead({ eyebrow, title, action, size = "h-lg", children }: { eyebrow: string; title: React.ReactNode; action?: React.ReactNode; size?: "h-lg" | "h-xl"; children?: React.ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={`${size} mt-5`}>{title}</h2>
      </div>
      {children && <p className="max-w-md leading-relaxed text-muted md:pb-2">{children}</p>}
      {action}
    </div>
  );
}

export function ArrowBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:rotate-45 ${className}`}>
      <ArrowUpRight className="size-5" />
    </span>
  );
}

/** Full-bleed cover image for a positioned parent. */
export function Cover({ src, alt = "", sizes = "100vw", priority = false, className = "", quality }: { src: string; alt?: string; sizes?: string; priority?: boolean; className?: string; quality?: 75 | 85 | 95 }) {
  return <Image src={src} alt={alt} fill sizes={sizes} preload={priority} quality={quality} className={`object-cover ${className}`} />;
}

export function Shade() {
  return <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/30 to-transparent" />;
}

/** Puts each line of a heading on its own row. */
export const Lines = ({ lines }: { lines: string[] }) => <>{lines.map((l, i) => <span key={l}>{i > 0 && <br />}{l}</span>)}</>;
