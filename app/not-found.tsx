import Link from "next/link";
import { Button } from "@/components/ui/Elements";
import ParticleField from "@/components/ui/ParticleField";
import { common } from "@/data";

export default function NotFound() {
  const { code, title, description, buttonText, buttonUrl, secondButton, linksTitle, links } = common.notFound;
  return (
    <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-20 pt-32 text-center">
      <ParticleField className="-z-10 inset-x-0 bottom-0 h-3/5 opacity-60" />
      {/* Radar sweeping behind the number. */}
      <div aria-hidden className="radar -z-10"><span /><span /><span /></div>
      <div className="stagger flex flex-col items-center">
        <p data-text={code} className="glitch font-display text-[34vw] font-extrabold leading-none tracking-tighter sm:text-[220px]">{code}</p>
        <h1 className="h-lg mt-2">{title}</h1>
        <p className="mt-4 max-w-md text-muted">{description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={buttonUrl}>{buttonText}</Button>
          <Button href={secondButton.url} variant="ghost">{secondButton.label}</Button>
        </div>
        <p className="mt-12 text-sm text-muted">{linksTitle}</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {links.map(({ label, url }) => <li key={url}><Link href={url} className="glass block rounded-full px-4 py-2 text-sm transition hover:bg-white/15">{label}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}
