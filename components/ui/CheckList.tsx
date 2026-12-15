import { Check } from "./Icons";

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((t) => (
        <li key={t} className="flex gap-3"><span className="bg-brand mt-0.5 grid size-6 shrink-0 place-items-center rounded-full"><Check className="size-3.5" /></span>{t}</li>
      ))}
    </ul>
  );
}
