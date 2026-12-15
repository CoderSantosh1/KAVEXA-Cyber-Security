import LeadForm from "@/components/sections/Contact/LeadForm";
import { CheckList } from "@/components/ui/CheckList";
import { Eyebrow } from "@/components/ui/Elements";
import type { LeadFormData, PagesData } from "@/type/section";

export default function AuditSection({ data, form, email }: { data: PagesData["audit"]; form: LeadFormData; email: string }) {
  return (
    <section className="py-20">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Eyebrow>{data.checks.eyebrow}</Eyebrow>
          <h2 className="h-lg mt-5 mb-8">{data.checks.title}</h2>
          <CheckList items={data.checks.items} />
        </div>
        <LeadForm data={form} copy={data.form} email={email} />
      </div>
    </section>
  );
}
