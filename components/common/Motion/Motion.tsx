"use client";

import { animate as anime, stagger } from "animejs";
import Lenis from "lenis";
import { animate, scroll } from "motion";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

// What animates in as you scroll. Anything inside another match moves with its parent.
const REVEAL = "main .reveal, main section h2, main section h2 ~ p, main section h2 ~ ul, main section h2 ~ dl, main details, main form, main article section, main ul.space-y-4 > li, main .mb-10 > a, footer > div > div";
const COUNT = "main dd, main [data-count]";
const TILT = "main a.group, main article.glass, main li.glass, main figure, main dl > div";
const EASE = [0.16, 1, 0.3, 1] as const;

/** Runs a number from zero up to the value already in the element, e.g. "1,900+" or "99.98%". */
function countUp(el: HTMLElement) {
  const node = el.childNodes.length === 1 ? el.firstChild : null;
  const final = node?.nodeValue ?? "";
  const match = final.match(/^(\D*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  // Skip "24/7", and years like 2014.
  if (!node || !match || match[3].startsWith("/") || /^(19|20)\d\d$/.test(match[2])) return;
  const [, before, digits, after] = match;
  const decimals = digits.split(".")[1]?.length ?? 0;
  const format = new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: digits.includes(",") });
  const counter = { value: 0 };
  anime(counter, {
    value: Number(digits.replace(/,/g, "")),
    duration: 2000,
    ease: "outExpo",
    onUpdate: () => { node.nodeValue = before + format.format(counter.value) + after; },
    onComplete: () => { node.nodeValue = final; },
  });
}

/** Cards lean towards the pointer and carry a soft spotlight. */
function tilt(el: HTMLElement, signal: AbortSignal) {
  el.dataset.tilt = "";
  const spring = { type: "spring", stiffness: 180, damping: 18 } as const;
  el.addEventListener("pointermove", (e) => {
    if (el.hasAttribute("data-reveal") && !el.hasAttribute("data-shown")) return;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    // Large cards lean less than small ones.
    const max = box.width > 500 ? 3 : 7;
    animate(el, { rotateX: (0.5 - y) * max, rotateY: (x - 0.5) * max, y: -6, transformPerspective: 1000 }, spring);
  }, { signal });
  el.addEventListener("pointerleave", () => { animate(el, { rotateX: 0, rotateY: 0, y: 0, transformPerspective: 1000 }, spring); }, { signal });
}

/** Buttons pull gently towards the pointer. The CSS transition on them does the smoothing. */
function magnet(el: HTMLElement, signal: AbortSignal) {
  el.addEventListener("pointermove", (e) => {
    const box = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - box.left - box.width / 2) * 0.18}px, ${(e.clientY - box.top - box.height / 2) * 0.3}px)`;
  }, { signal });
  el.addEventListener("pointerleave", () => { el.style.transform = ""; }, { signal });
}

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Motion() {
  const path = usePathname();
  const firstLoad = useRef(path);

  // Smooth, weighted scrolling for the whole site.
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.085, anchors: true });
    return () => lenis.destroy();
  }, []);

  useBeforePaint(() => {
    if (reduced()) return;
    const loading = firstLoad.current === path;
    const abort = new AbortController();
    const stops: (() => void)[] = [];

    const reveal = new IntersectionObserver((entries) => {
      let order = 0; // items that appear together follow one another
      for (const { isIntersecting, boundingClientRect, target } of entries) {
        if (!isIntersecting && boundingClientRect.bottom > 0) continue;
        const el = target as HTMLElement;
        const zoom = el.dataset.reveal === "zoom";
        reveal.unobserve(el);
        animate(
          el,
          { opacity: [0, 1], y: [zoom ? 48 : 60, 0], scale: [zoom ? 0.92 : 0.98, 1], rotateX: [zoom ? 8 : 0, 0], filter: ["blur(12px)", "blur(0px)"], transformPerspective: 1200 },
          { duration: 1.1, ease: EASE, delay: Math.min(order++, 6) * 0.1 },
        ).then(() => {
          el.dataset.shown = "";
          // Motion writes its final values as it finishes, so clear them on the next frame.
          // That hands the element back to CSS and hover, and blur effects behave normally.
          requestAnimationFrame(() => { el.style.opacity = el.style.transform = el.style.filter = ""; });
        });
      }
    }, { threshold: 0.08 });

    const enter = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        enter.unobserve(target);
        const el = target as HTMLElement;
        if (el.matches("ul")) anime(el.querySelectorAll("li"), { opacity: [0, 1], x: [-24, 0], delay: stagger(90, { start: 150 }), duration: 900, ease: "outExpo" });
        else countUp(el);
      }
    }, { threshold: 0.5 });

    for (const el of document.querySelectorAll<HTMLElement>(REVEAL)) {
      if (el.parentElement?.closest(REVEAL) || el.dataset.shown !== undefined) continue;
      // On the first load, leave what is already on screen alone so it does not blink.
      if (loading && el.getBoundingClientRect().top < window.innerHeight) continue;
      el.dataset.reveal = el.querySelector("img") ? "zoom" : "up";
      reveal.observe(el);
    }
    document.querySelectorAll(`${COUNT}, main ul.space-y-4`).forEach((el) => enter.observe(el));

    // Photos drift more slowly than the page.
    for (const img of document.querySelectorAll<HTMLElement>("main section img:not(.hero-image)")) {
      const frame = img.parentElement!;
      frame.style.overflow = "hidden"; // the zoomed photo must not spill past its section
      stops.push(scroll(animate(img, { y: ["-6%", "6%"], scale: [1.14, 1.14] }, { ease: "linear" }), { target: frame, offset: ["start end", "end start"] }));
    }
    // The big footer wordmark rises into place.
    const mark = document.querySelector<HTMLElement>("footer > p");
    if (mark) stops.push(scroll(animate(mark, { y: ["45%", "0%"], opacity: [0, 1] }, { ease: "linear" }), { target: mark, offset: ["start end", "end end"] }));

    if (window.matchMedia("(hover: hover)").matches) {
      document.querySelectorAll<HTMLElement>(TILT).forEach((el) => tilt(el, abort.signal));
      document.querySelectorAll<HTMLElement>(".shine").forEach((el) => magnet(el, abort.signal));
    }

    return () => {
      reveal.disconnect();
      enter.disconnect();
      abort.abort();
      stops.forEach((stop) => stop());
    };
  }, [path]);

  return <div aria-hidden className="scroll-progress" />;
}
