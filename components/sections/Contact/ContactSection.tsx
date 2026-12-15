import LeadForm from "./LeadForm";
import type { LeadFormData, PagesData } from "@/type/section";

export default function ContactSection({ data, form, email }: { data: PagesData["contact"]; form: LeadFormData; email: string }) {
  return (
    <section className="py-20">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <div className="grid content-start gap-4">
          {data.info.map(({ label, value }) => <div key={label} className="glass rounded-3xl p-6"><p className="text-sm text-muted">{label}</p><p className="mt-1 font-display text-xl break-words">{value}</p></div>)}
        </div>
        <LeadForm data={form} copy={data.form} email={email} />
      </div>
    </section>
  );
}
