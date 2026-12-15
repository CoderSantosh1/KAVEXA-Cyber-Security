import { Cover } from "@/components/ui/Elements";

export default function GalleryGridSection({ images, alt }: { images: string[]; alt: string }) {
  return (
    <section className="pb-20">
      <div className="shell columns-1 gap-5 sm:columns-2 lg:columns-3">
        {images.map((src, i) => (
          <div key={src} className={`reveal relative mb-5 break-inside-avoid overflow-hidden rounded-3xl ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
            <Cover src={src} alt={alt} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
