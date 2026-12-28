import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import CatalogClient from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "All Tags, Labels & Stickers | Aurelia Label Studio",
  description:
    "Browse 15 custom sticker, adhesive label, roll label, barcode, security seal, and paper hang tag categories in this Next.js template.",
};

export default function ProductsPage() {
  return (
    <div className="bg-ivory pt-20">
      {/* Breadcrumb + Editorial Header */}
      <section className="border-b border-cream-dark bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-charcoal/65">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-ink">Products</span>
          </nav>

          <div className="mt-6 max-w-2xl">
            <span className="eyebrow">Our Catalogue</span>
            <h1 className="mt-3 font-serif text-[44px] font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-[58px]">
              Every Tag, Label &amp; Sticker
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-charcoal/80 sm:text-base">
              Explore die-cut vinyl stickers, clear bottle labels, recycled
              kraft seals, foil-stamped hang tags, barcode rolls, and
              tamper-evident security stickers.
            </p>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <CatalogClient />
        </div>
      </section>
    </div>
  );
}
