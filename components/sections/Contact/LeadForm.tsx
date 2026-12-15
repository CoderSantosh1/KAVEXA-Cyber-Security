"use client";

import { useState } from "react";
import { Check } from "@/components/ui/Icons";
import type { FormCopy, LeadFormData } from "@/type/section";

const field = "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-[15px] placeholder:text-white/35 focus:border-violet focus:outline-none";
/** Opens the visitor's email app. Set the inbox in data.json (common.contactEmail), or post to your own API route instead. */
export default function LeadForm({ data, copy, email }: { data: LeadFormData; copy: FormCopy; email: string }) {
  const { name, company, size, message } = data.fields;
  const { subject, submit } = copy;
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = ["name", "email", "company", "size", "message"].map((k) => `${k}: ${d.get(k) ?? ""}`).join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="glass grid gap-5 rounded-3xl p-6 sm:grid-cols-2 lg:p-8">
      <label className="grid gap-2 text-sm">{name.label}<input name="name" required autoComplete="name" className={field} placeholder={name.placeholder} /></label>
      <label className="grid gap-2 text-sm">{data.fields.email.label}<input name="email" type="email" required autoComplete="email" className={field} placeholder={data.fields.email.placeholder} /></label>
      <label className="grid gap-2 text-sm">{company.label}<input name="company" required autoComplete="organization" className={field} placeholder={company.placeholder} /></label>
      <label className="grid gap-2 text-sm">{size.label}
        <select name="size" className={`${field} [&>option]:bg-panel`}>{size.options.map((o) => <option key={o}>{o}</option>)}</select>
      </label>
      <label className="grid gap-2 text-sm sm:col-span-2">{message.label}<textarea name="message" rows={5} className={field} placeholder={message.placeholder} /></label>
      <button type="submit" className="bg-brand h-14 rounded-full font-semibold transition hover:-translate-y-0.5 sm:col-span-2">{submit}</button>
      {sent && <p role="status" className="flex items-center gap-2 text-sm text-cyan sm:col-span-2"><Check /> {data.success}</p>}
    </form>
  );
}
