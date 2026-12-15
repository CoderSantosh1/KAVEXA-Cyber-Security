import Link from "next/link";
import { Mark, Social } from "@/components/ui/Icons";
import ParticleField from "@/components/ui/ParticleField";
import type { FooterData } from "@/type/section";

export default function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="shell pt-16 pb-8">
      <ParticleField className="inset-y-0 left-[calc(50%-50vw)] -z-[1] w-screen opacity-70" />
      <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 font-display text-xl font-bold tracking-wide">
            <Mark className="size-9" /> {data.brand}
          </Link>
          <p className="mt-4 text-muted">{data.tagline}</p>
          <div className="mt-5 flex gap-3">
            {data.social.map(({ icon, url }) => (
              <a key={icon} href={url} target="_blank" rel="noreferrer" aria-label={icon} className="glass grid size-11 place-items-center rounded-full transition hover:bg-white/15">
                <Social name={icon} />
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:gap-16">
          {data.columns.map(({ title, links }) => (
            <div key={title}>
              <p className="mb-4 text-sm text-muted">{title}</p>
              <ul className="space-y-3 text-[15px]">
                {links.map(({ label, url }) => <li key={label}><Link href={url} className="transition hover:text-cyan">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p aria-hidden className="mt-14 select-none bg-linear-to-b from-white/12 to-transparent bg-clip-text text-center font-display text-[20.5vw] font-extrabold leading-[0.9] text-transparent min-[1440px]:text-[295px]">{data.brand}</p>

      <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>{data.copyright}  <a href={data.PoweredBy.url}  className="hover:text-red-500" target="_blank" rel="noreferrer">{data.PoweredBy.label}</a></p>
        <p className="flex gap-2">
          {data.legalLinks.map(({ label, url }, i) => (
            <span key={url} className="flex gap-2">{i > 0 && "·"}<Link href={url} className="hover:text-white">{label}</Link></span>
          ))}
        </p>
      </div>
    </footer>
  );
}
