import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import MembersSection from "@/components/sections/Team/MembersSection";
import Portrait from "@/components/sections/Team/Portrait";
import { CheckList } from "@/components/ui/CheckList";
import { pages, sections } from "@/data";

const members = pages.team.members.items;
const copy = pages.teamDetail;

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => members.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = members.find((x) => x.slug === slug);
  return { title: m?.name, description: m?.bio };
}

export default async function MemberPage({ params }: Props) {
  const { slug } = await params;
  const m = members.find((x) => x.slug === slug);
  if (!m) notFound();

  return (
    <>
      <PageBanner data={{ eyebrow: m.role, title: m.name, image: copy.image, breadcrumbs: [copy.parent, { label: m.name }] }} />
      <section className="py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Portrait member={m} className="reveal aspect-[4/5] rounded-3xl" />
          <div>
            <h2 className="h-lg">{m.role}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{m.bio}</p>
            <dl className="mt-8 max-w-xs"><div className="glass rounded-3xl p-6"><dt className="text-sm text-muted">{copy.experienceLabel}</dt><dd className="mt-1 font-display text-3xl">{m.experience}</dd></div></dl>
            <h3 className="mt-10 mb-4 font-display text-2xl tracking-tight">{copy.focusTitle}</h3>
            <CheckList items={m.focus} />
            <a href={m.linkedin} target="_blank" rel="noreferrer" className="glass mt-8 inline-flex rounded-full px-5 py-2.5 text-sm transition hover:bg-white/15">LinkedIn ↗</a>
          </div>
        </div>
      </section>
      <MembersSection data={copy.more} members={members.filter((x) => x.slug !== m.slug).slice(0, 3)} />
      <CtaBanner data={sections.cta} />
    </>
  );
}
