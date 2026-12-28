"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { PRODUCTS, whatsappLink } from "@/lib/data";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    product: "Die-Cut Vinyl Stickers",
    message: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-cream-dark bg-white p-8 text-center shadow-soft sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-serif text-3xl font-medium text-ink">
          Sample Request Received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-charcoal/80">
          Thank you, <span className="font-medium text-ink">{form.name}</span>.
          Our demo studio team will follow up regarding{" "}
          <span className="font-medium text-ink">{form.product}</span> within
          one business day.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink(
              `Hello! I am ${form.name} from ${form.company || "my brand"}. I just requested a sample kit for ${form.product}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-md"
          >
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="btn-ghost btn-md"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-cream-dark bg-white p-7 shadow-soft sm:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-xl border border-cream-dark bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 transition-colors focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-company"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Brand or company name"
            className="w-full rounded-xl border border-cream-dark bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 transition-colors focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-cream-dark bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 transition-colors focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@yourbrand.com"
            className="w-full rounded-xl border border-cream-dark bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 transition-colors focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-product"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
        >
          Product of Interest
        </label>
        <select
          id="contact-product"
          name="product"
          value={form.product}
          onChange={(e) => setForm({ ...form, product: e.target.value })}
          className="w-full rounded-xl border border-cream-dark bg-ivory/60 px-4 py-3 text-sm text-ink transition-colors focus:border-gold focus:bg-white focus:outline-none"
        >
          {PRODUCTS.map((p) => (
            <option key={p.slug} value={p.name}>
              {p.name}
            </option>
          ))}
          <option value="Multiple / Not sure">Multiple / Not sure</option>
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us your sticker/label size, shape, finish, adhesive, or quantity..."
          className="w-full rounded-xl border border-cream-dark bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 transition-colors focus:border-gold focus:bg-white focus:outline-none"
        />
      </div>

      <button type="submit" className="btn-primary btn-lg mt-6 w-full">
        <Send className="h-4 w-4" />
        Send Inquiry
      </button>

      <p className="mt-4 text-center text-xs text-charcoal/60">
        Your details are used strictly to share quotes and sample kits. We never
        share your information with third parties.
      </p>
    </form>
  );
}
