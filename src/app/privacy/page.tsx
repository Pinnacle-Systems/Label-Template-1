import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE.name}`,
  description: `Privacy policy for ${SITE.legalName}`,
};

export default function PrivacyPage() {
  return (
    <article className="bg-ivory pb-24 pt-36">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <span className="eyebrow">Legal</span>
        <h1 className="mt-3 font-serif text-[44px] font-normal text-ink sm:text-[54px]">
          Privacy Policy
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-charcoal/60">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 border-t border-cream-dark pt-8 text-[15px] leading-[1.8] text-charcoal/90">
          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a sample request or quote inquiry on{" "}
              {SITE.domain}, we collect the details you provide such as your
              name, company name, phone number, email address, and product
              specifications.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">
              2. How We Use Your Details
            </h2>
            <p className="mt-2">
              We use your inquiry details exclusively to prepare custom quotes,
              coordinate digital artwork proofs, dispatch physical sample kits,
              and provide order updates via email, phone, or WhatsApp. We do not
              sell or rent customer data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">
              3. Contact &amp; Data Requests
            </h2>
            <p className="mt-2">
              For any privacy-related request, contact us at{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="font-medium text-gold-dark underline underline-offset-4"
              >
                {SITE.email}
              </a>{" "}
              or call {SITE.phoneDisplay}.
            </p>
          </section>
        </div>

        <Link href="/" className="btn-ghost btn-md mt-12">
          ← Back to Home
        </Link>
      </div>
    </article>
  );
}
