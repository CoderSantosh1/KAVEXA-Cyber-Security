"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import NavIcon from "./NavIcon";
import { Mark } from "@/components/ui/Icons";
import { Button, Cover, Shade } from "@/components/ui/Elements";
import type { HeaderData, MenuLink, NavItem } from "@/type/section";

const linksOf = (item: NavItem): MenuLink[] => item.dropdown ?? item.columns?.flatMap((c) => c.items) ?? [];

const pill = "flex items-center gap-1.5 rounded-full px-3.5 py-[11px] min-[1340px]:px-5 text-[15px] font-medium transition";
const panel = "rounded-3xl border border-white/12 bg-[#111319]/92 p-6 text-left shadow-2xl shadow-black/50 backdrop-blur-[24px]";

const Chevron = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`size-3 transition-transform ${open ? "rotate-180" : ""}`}><path d="m2.5 4.5 3.5 3.5 3.5-3.5" /></svg>
);

function Item({ link, onClick, current }: { link: MenuLink; onClick: () => void; current: boolean }) {
  return (
    <Link href={link.url} onClick={onClick} aria-current={current ? "page" : undefined} className={`flex gap-3 rounded-2xl p-2 transition hover:bg-white/6 ${current ? "bg-white/10 ring-1 ring-white/15" : ""}`}>
      <NavIcon name={link.icon} />
      <span className="min-w-0">
        <span className="block text-[15px] leading-5 font-semibold text-white">{link.label}</span>
        <span className="mt-0.5 block text-[13px] leading-5 text-white/60">{link.description}</span>
      </span>
    </Link>
  );
}

export default function Header({ data }: { data: HeaderData }) {
  const path = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [menu, setMenu] = useState<string | null>(null); // desktop dropdown
  const [hash, setHash] = useState("");
  const bar = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = (label: string | null) => { clearTimeout(timer.current); setMenu(label); };
  const hideSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setMenu(null), 150); };

  useEffect(() => {
    if (!menu) return;
    const outside = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setMenu(null); };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      bar.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
      setMenu(null);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [menu]);

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [path]);

  // A menu link is current when its page matches and its #section (if any) is the one in the address bar.
  const current = (href: string) => {
    const [base, h = ""] = href.split("#");
    const onPage = base === "/" ? path === "/" : path === base || path.startsWith(`${base}/`);
    return onPage && (h ? `#${h}` === hash : !hash || !path.startsWith(base) || path !== base);
  };
  const matches = (href: string) => {
    const base = href.split("#")[0];
    return base === "/" ? path === "/" : path === base || path.startsWith(`${base}/`);
  };
  const active = (item: NavItem) => (item.url ? matches(item.url) : false) || linksOf(item).some((l) => matches(l.url));
  const close = () => show(null);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="shell flex items-center justify-between gap-4 py-5 min-[1200px]:grid min-[1200px]:grid-cols-[1fr_auto_1fr] min-[1200px]:py-8">
        <Link href="/" aria-label={`${data.brand} home`} onClick={() => { setOpen(false); close(); }} className="flex items-center gap-2.5 justify-self-start whitespace-nowrap font-display text-xl font-bold tracking-wide min-[1200px]:gap-2 min-[1200px]:text-base min-[1340px]:gap-3 min-[1340px]:text-[22px]">
          <Mark className="size-11 min-[1200px]:size-10 min-[1340px]:size-13" />
          {data.brand}
        </Link>

        {/* The blur sits on ::before so the dropdowns inside can blur the page themselves. */}
        <nav ref={bar} aria-label="Main" className="relative isolate hidden rounded-full border border-white/14 bg-white/6 p-1.5 before:absolute before:inset-0 before:-z-10 before:rounded-full before:backdrop-blur-[20px] min-[1200px]:block">
          <ul className="flex gap-1">
            {data.navigation.map((item) => {
              const isOpen = menu === item.label;
              const tone = active(item) || isOpen ? "bg-white/14 text-white" : "text-white/75 hover:text-white";
              if (!item.dropdown && !item.columns) {
                return <li key={item.label}><Link href={item.url ?? "/"} onClick={close} aria-current={active(item) ? "page" : undefined} className={`${pill} ${tone}`}>{item.label}</Link></li>;
              }
              const mega = Boolean(item.columns);
              const id = `menu-${item.label.toLowerCase()}`;
              return (
                <li
                  key={item.label}
                  className={mega ? "" : "relative"}
                  onPointerEnter={(e) => e.pointerType === "mouse" && show(item.label)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
                  onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) close(); }}
                >
                  {/* detail is 0 for keyboard activation: only then does a second press close the menu. */}
                  <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={(e) => show(isOpen && e.detail === 0 ? null : item.label)} className={`${pill} ${tone}`}>
                    {item.label}
                    <Chevron open={isOpen} />
                  </button>
                  <div id={id} hidden={!isOpen} className={`absolute left-1/2 -translate-x-1/2 ${mega ? "top-full w-[min(1120px,calc(100vw-2rem))] pt-3" : (item.dropdown?.length ?? 0) > 5 ? "top-full w-[560px] pt-[19px]" : "top-full w-80 pt-[19px]"}`}>
                    {mega && <span aria-hidden className="absolute inset-x-0 bottom-full h-[7px]" />}
                    {item.columns ? (
                      <div className={`${panel} grid grid-cols-[1fr_1fr_1fr_1.05fr] gap-4`}>
                        {item.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="mb-3 px-2 text-xs font-semibold tracking-widest text-white/45 uppercase">{col.heading}</p>
                            <ul className="space-y-1">{col.items.map((l) => <li key={l.url}><Item link={l} onClick={close} current={current(l.url)} /></li>)}</ul>
                          </div>
                        ))}
                        <div className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl p-5">
                          {item.feature && <Cover src={item.feature.image} sizes="280px" className="-z-20" />}
                          <span className="absolute inset-0 -z-10"><Shade /></span>
                          <p className="mb-4 font-display text-2xl leading-tight tracking-tight">{item.feature?.title}</p>
                          <span onClick={close} className="grid"><Button href={data.ctaUrl} className="w-full justify-between">{data.ctaText}</Button></span>
                        </div>
                      </div>
                    ) : (
                      <ul className={`${panel} grid gap-1 ${(item.dropdown?.length ?? 0) > 5 ? "grid-cols-2" : ""}`}>{item.dropdown?.map((l) => <li key={l.url}><Item link={l} onClick={close} current={current(l.url)} /></li>)}</ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto hidden lg:block min-[1200px]:justify-self-end"><Button href={data.ctaUrl}>{data.ctaText}</Button></div>

        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="glass grid size-12 shrink-0 place-items-center rounded-full min-[1200px]:hidden">
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="shell pb-6 min-[1200px]:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1 rounded-3xl border border-white/12 bg-[#111319]/95 p-3 backdrop-blur-[24px]" onClick={(e) => { if ((e.target as Element).closest("a")) setOpen(false); }}>
            {data.navigation.map((item) => {
              const tone = active(item) ? "bg-white/14" : "text-white/75";
              if (!item.dropdown && !item.columns) return <Link key={item.label} href={item.url ?? "/"} className={`rounded-2xl px-4 py-3 font-medium ${tone}`}>{item.label}</Link>;
              return (
                <details key={item.label} name="mobile-nav" className="group">
                  <summary className={`flex cursor-pointer list-none items-center justify-between rounded-2xl px-4 py-3 font-medium [&::-webkit-details-marker]:hidden ${tone}`}>
                    {item.label}
                    <span className="transition-transform group-open:rotate-180"><Chevron open={false} /></span>
                  </summary>
                  <div className="px-1 py-2">
                    {(item.columns ?? [{ heading: "", items: linksOf(item) }]).map((col) => (
                      <div key={col.heading} className="mb-2 last:mb-0">
                        {col.heading && <p className="px-2 py-2 text-xs font-semibold tracking-widest text-white/45 uppercase">{col.heading}</p>}
                        <ul className="grid gap-1 sm:grid-cols-2">{col.items.map((l) => <li key={l.url}><Item link={l} onClick={close} current={current(l.url)} /></li>)}</ul>
                      </div>
                    ))}
                  </div>
                </details>
              );
            })}
            <Button href={data.ctaUrl} className="mt-2 justify-between lg:hidden">{data.ctaText}</Button>
          </nav>
        </div>
      )}
    </header>
  );
}
