import { PostCard } from "@/components/ui/Cards";
import type { Post } from "@/type/section";

export default function PostListSection({ posts }: { posts: Post[] }) {
  return (
    <section id="threat-reports" className="py-20">
      <div className="shell grid gap-5 md:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} className="min-h-[440px]" />)}</div>
    </section>
  );
}
