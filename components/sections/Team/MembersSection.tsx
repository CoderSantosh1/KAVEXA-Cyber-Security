import Link from "next/link";
import { ArrowBadge, SectionHead } from "@/components/ui/Elements";
import Portrait from "./Portrait";
import type { Heading, Member } from "@/type/section";

export default function MembersSection({ data, members }: { data: Heading; members: Member[] }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => (
            <Link key={m.slug} href={`/team/${m.slug}`} className="reveal group glass flex flex-col overflow-hidden rounded-3xl">
              <Portrait member={m} className="aspect-[4/3]" />
              <span className="flex items-center justify-between gap-4 p-6">
                <span>
                  <span className="block font-display text-2xl tracking-tight">{m.name}</span>
                  <span className="mt-1 block text-sm text-muted">{m.role}</span>
                </span>
                <ArrowBadge />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
