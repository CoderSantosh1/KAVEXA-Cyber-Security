import Prose from "@/components/ui/Prose";
import type { TextSection } from "@/type/section";

export default function PolicyContentSection({ content }: { content: TextSection[] }) {
  return (
    <div className="shell max-w-3xl py-16">
      <Prose sections={content} />
    </div>
  );
}
