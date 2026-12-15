import { PostCard } from "@/components/ui/Cards";
import { Button, SectionHead } from "@/components/ui/Elements";
import type { ListingHeading, Post } from "@/type/section";

export default function LatestInsightsSection({ data, posts }: { data: ListingHeading; posts: Post[] }) {
  return (
    <section className="py-20 lg:py-24">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} size="h-xl" title={data.title} action={<Button href={data.button.url} variant="ghost" className="w-fit">{data.button.label}</Button>} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[2.8fr_1fr_1fr]">
          <PostCard post={posts[0]} large className="sm:col-span-2 lg:col-span-1 lg:h-[440px]" />
          <PostCard post={posts[1]} className="lg:h-[440px]" />
          <PostCard post={posts[2]} className="lg:h-[440px]" />
        </div>
      </div>
    </section>
  );
}
