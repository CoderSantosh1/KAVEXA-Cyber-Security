import type { TextSection } from "@/type/section";

export default function Prose({ sections }: { sections: TextSection[] }) {
  return (
    <div className="space-y-10">
      {sections.map(({ heading, text }) => (
        <section key={heading} id={heading.toLowerCase().replace(/[^a-z]+/g, "-")} className="scroll-mt-24">
          <h2 className="font-display text-2xl tracking-tight">{heading}</h2>
          <p className="mt-3 leading-relaxed text-muted">{text}</p>
        </section>
      ))}
    </div>
  );
}
