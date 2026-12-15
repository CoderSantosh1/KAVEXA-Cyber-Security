import { ShieldCheck } from "@/components/ui/Icons";
import type { Figure } from "@/type/section";

export default function ResponseTile({ data }: { data: Figure }) {
  return (
    <div className="reveal bg-brand flex min-h-64 flex-col justify-between rounded-3xl p-8">
      <ShieldCheck className="size-9" />
      <div><p data-count className="font-display text-6xl tracking-tight lg:text-7xl">{data.value}</p><p className="mt-2 text-white/85">{data.label}</p></div>
    </div>
  );
}
