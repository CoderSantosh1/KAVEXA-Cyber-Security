import { PostCard } from "@/components/ui/Cards";
import { SectionHead } from "@/components/ui/Elements";
import type { Heading, Post } from "@/type/section";

export default function MorePostsSection({ data, posts }: { data: Heading; posts: Post[] }) {
  return (
    <section className="py-12">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="grid gap-5 md:grid-cols-2">{posts.map((x) => <PostCard key={x.slug} post={x} />)}</div>
      </div>
    </section>
  );
}
