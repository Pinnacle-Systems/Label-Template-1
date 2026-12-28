import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: `Terms of Service | ${SITE.name}`,
  description: `Terms of service for ${SITE.legalName}`,
};

export default function TermsPage() {
  return (
    <article className="bg-ivory pb-24 pt-36">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <span className="eyebrow">Legal</span>
        <h1 className="mt-3 font-serif text-[44px] font-normal text-ink sm:text-[54px]">
          Terms of Service
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-charcoal/60">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 border-t border-cream-dark pt-8 text-[15px] leading-[1.8] text-charcoal/90">
          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">
              1. Quotes &amp; Minimum Order Quantities
            </h2>
            <p className="mt-2">
              All custom tag, label, and sticker quotations depend on
              dimensions, material stock, adhesive type, finishing, and order
              quantity. Standard MOQs apply per design unless otherwise
              confirmed in writing.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">
              2. Sampling &amp; Artwork Approval
            </h2>
            <p className="mt-2">
              Bulk manufacturing begins strictly after written approval of the
              digital proof and/or physical loom swatch. Buyers confirm rights
              and authorization to reproduce submitted trademarks and logos.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">
              3. Production Tolerances &amp; Dispatch
            </h2>
            <p className="mt-2">
              Due to textile manufacturing norms, final dispatched quantities
              may vary by ±5% and are invoiced accordingly. Standard lead times
              begin after artwork sign-off and deposit confirmation.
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
