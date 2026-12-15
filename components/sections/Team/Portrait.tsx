import { Cover } from "@/components/ui/Elements";
import type { Member } from "@/type/section";

/** The member's photo, or their initials until one is set in data.json. */
export default function Portrait({ member, className = "" }: { member: Member; className?: string }) {
  return (
    <div className={`relative isolate grid place-items-center overflow-hidden bg-linear-to-br from-blue/40 via-violet/30 to-ink ${className}`}>
      {member.image ? (
        <Cover src={member.image} alt={member.name} sizes="(min-width:1024px) 33vw, 100vw" className="object-[50%_20%] transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <span aria-hidden className="font-display text-7xl font-bold text-white/85">{member.name.split(" ").map((w) => w[0]).join("")}</span>
      )}
    </div>
  );
}
