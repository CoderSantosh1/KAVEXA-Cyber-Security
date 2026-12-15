import { SectionHead } from "@/components/ui/Elements";
import type { PagesData } from "@/type/section";

export default function CompareSection({ data }: { data: PagesData["whyChoose"]["compare"] }) {
  return (
    <section className="py-20">
      <div className="shell">
        <SectionHead eyebrow={data.eyebrow} title={data.title} />
        <div className="reveal glass overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-white/10 font-display text-lg">
                <td className="p-5 lg:p-6" />
                <th scope="col" className="bg-blue/15 p-5 lg:p-6">{data.us}</th>
                <th scope="col" className="p-5 text-muted lg:p-6">{data.them}</th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map(({ point, us, them }) => (
                <tr key={point} className="border-b border-white/10 last:border-0">
                  <th scope="row" className="p-5 font-medium lg:p-6">{point}</th>
                  <td className="bg-blue/15 p-5 lg:p-6"><span className="mr-2 text-cyan">✓</span>{us}</td>
                  <td className="p-5 text-muted lg:p-6">{them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
