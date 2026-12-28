"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Grid3x3,
  LayoutGrid,
  MessageCircle,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import Accordion from "./Accordion";
import LabelArtwork from "./LabelArtwork";
import LabelDesignerModal from "./LabelDesignerModal";
import {
  PRODUCT_FAQS,
  Product,
  STICKER_OPTIONS,
  whatsappLink,
} from "@/lib/data";

interface ProductDetailClientProps {
  product: Product;
  prevProduct: Product;
  nextProduct: Product;
  related: Product[];
}

const OPTION_GROUPS = ["All", "Material", "Finish", "Cut & Format"] as const;

const APPLICATIONS = [
  "Glass Bottles & Jars",
  "Cosmetic Packaging",
  "Retail & Gift Boxes",
  "Shipping & Mailers",
  "Food & Coffee Bags",
  "Electronics & Tools",
  "Candle Containers",
  "Warehouse Cartons",
];

const DIFFERENCES = [
  { title: "Precision Die-Cutting", desc: "Crisp custom contours for circles, arches, seals, and logo shapes." },
  { title: "Vibrant CMYK + White", desc: "Opaque white under-printing so colours pop on clear and dark stocks." },
  { title: "48-Hr Digital Proofs", desc: "Review exact bleed lines and foil overlays before printing." },
  { title: "Water & Oil Resistance", desc: "Laminated BOPP and vinyl stocks built to survive cold and moisture." },
  { title: "Clean-Peel or Permanent", desc: "Tailored adhesives for glass, paperboard, plastic, and corrugate." },
  { title: "Flexible Batch Runs", desc: "Low MOQs starting at 500 pieces up to high-volume continuous rolls." },
];

const MFG_STEPS = [
  { num: "01", title: "Specs", desc: "Choose stock, shape, size & finish." },
  { num: "02", title: "Artwork", desc: "Set up bleed, die-line & white ink." },
  { num: "03", title: "Digital Proof", desc: "Approve layout within 48 hours." },
  { num: "04", title: "Print & Foil", desc: "High-res press, foil & lamination." },
  { num: "05", title: "Die-Cut & QC", desc: "Clean cuts, peel & scan checks." },
  { num: "06", title: "Pack & Ship", desc: "Sealed rolls or flat-packed sheets." },
];

export default function ProductDetailClient({
  product,
  prevProduct,
  nextProduct,
  related,
}: ProductDetailClientProps) {
  const [designerOpen, setDesignerOpen] = useState(false);
  const [optFilter, setOptFilter] = useState<(typeof OPTION_GROUPS)[number]>("All");
  const [optCols, setOptCols] = useState<3 | 4>(4);
  const [lightboxItem, setLightboxItem] = useState<string | null>(null);

  const visibleOptions =
    optFilter === "All"
      ? STICKER_OPTIONS
      : STICKER_OPTIONS.filter((o) => o.group === optFilter);

  const gallerySlides = [
    { title: `${product.shortName} Seal 01`, palette: "dark" as const, image: product.image },
    { title: `${product.shortName} Tag 02`, palette: "cream" as const },
    { title: `${product.shortName} Foil 03`, palette: "gold" as const },
    { title: `${product.shortName} Study 04`, palette: "slate" as const },
  ];

  return (
    <div className="pt-20">
      {/* 1. Product Hero — bg-white */}
      <section className="border-b border-cream-dark bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-charcoal/65">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/products" className="hover:text-ink">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-ink">{product.name}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow">{product.category}</span>
              <h1 className="mt-3 font-serif text-[44px] font-normal leading-[1.06] tracking-[-0.02em] text-ink sm:text-[58px]">
                {product.headline}
              </h1>
              <p className="mt-5 text-[15px] leading-relaxed text-charcoal/85 sm:text-base">
                {product.subtitle}
              </p>

              {/* Quick Specs */}
              <div className="mt-7 flex flex-wrap gap-8 border-y border-cream-dark py-5">
                {product.quickStats.map((qs) => (
                  <div key={qs.label}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                      {qs.label}
                    </p>
                    <p className="mt-1 font-serif text-2xl font-medium text-ink">
                      {qs.value}
                    </p>
                  </div>
                ))}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                    SAMPLE MOQ
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium text-ink">
                    {product.moq}
                  </p>
                </div>
              </div>

              {/* 3 CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDesignerOpen(true)}
                  className="btn-primary btn-md"
                >
                  <Sparkles className="h-4 w-4" />
                  Customize Label / Tag
                </button>
                <a
                  href={whatsappLink(
                    `Hello! I would like a sample pack for ${product.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-md"
                >
                  ✦ Request Sample
                </a>
                <Link href="/#contact" className="btn-ghost btn-md">
                  Get Quote
                </Link>
              </div>

              {/* Trust Micro-Row */}
              <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-charcoal/75">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-gold-dark text-gold-dark" />
                  4.9 Demo Rating
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-gold-dark" />
                  Waterproof Options
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-gold-dark" />
                  48-Hr Proofs
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-cream-dark shadow-soft">
                <LabelArtwork
                  title={product.name}
                  subtitle={product.accentLabel}
                  palette={product.palette}
                  imageSrc={product.image}
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Materials, Finishes & Formats Grid — bg-ivory */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Materials &amp; Finishes</span>
              <h2 className="mt-2 font-serif text-[36px] font-normal text-ink sm:text-[44px]">
                Stocks, Coatings &amp; Cut Formats
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-2">
                {OPTION_GROUPS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={optFilter === g}
                    onClick={() => setOptFilter(g)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      optFilter === g
                        ? "bg-ink text-cream"
                        : "border border-cream-dark bg-white text-charcoal hover:border-gold"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <div className="hidden items-center gap-1 sm:flex">
                <button
                  type="button"
                  onClick={() => setOptCols(3)}
                  aria-label="3 columns"
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                    optCols === 3
                      ? "border-ink bg-ink text-cream"
                      : "border-cream-dark bg-white text-charcoal"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOptCols(4)}
                  aria-label="4 columns"
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                    optCols === 4
                      ? "border-ink bg-ink text-cream"
                      : "border-cream-dark bg-white text-charcoal"
                  }`}
                >
                  <Grid3x3 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
              optCols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {visibleOptions.map((opt) => (
              <div
                key={opt.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-cream-dark bg-white shadow-soft"
              >
                <div className="aspect-[4/3]">
                  <LabelArtwork
                    title={opt.name}
                    subtitle={opt.group}
                    palette={opt.palette}
                    variant="square"
                    imageSrc={opt.image}
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="eyebrow">{opt.group}</span>
                  <h3 className="mt-1.5 font-serif text-xl font-medium text-ink">
                    {opt.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-charcoal/75">
                    {opt.spec}
                  </p>
                  <a
                    href={whatsappLink(
                      `Hello! Please share a sample of ${opt.name} (${product.name}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark hover:text-ink"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Ask for a swatch
                  </a>
                </div>
              </div>
            ))}

            <div className="flex flex-col items-center justify-center rounded-2xl border border-gold/40 bg-ink p-7 text-center text-cream">
              <span className="eyebrow-light">Custom Shape?</span>
              <h3 className="mt-3 font-serif text-2xl font-normal">
                Bespoke Die-Cut &amp; Foil
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-cream/70">
                Preview custom sizes, stocks, foil shades, and quantities in
                seconds.
              </p>
              <button
                type="button"
                onClick={() => setDesignerOpen(true)}
                className="btn-primary btn-sm mt-6"
              >
                Open Configurator
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust Strip — bg-cream */}
      <section className="border-y border-cream-dark bg-cream py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-sm font-medium text-ink lg:px-8">
          <span className="inline-flex items-center gap-2">
            <Award className="h-4 w-4 text-gold-dark" /> Waterproof &amp; UV Safe
          </span>
          <span>Rolls, Sheets &amp; Die-Cut</span>
          <span>Custom Shapes</span>
          <span>Low MOQ · {product.moq}</span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-gold-dark" /> 48-Hr Digital Proofs
          </span>
        </div>
      </section>

      {/* 4. Specifications Split — bg-white */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-cream-dark">
              <LabelArtwork
                title={product.name}
                subtitle="SPECIFICATIONS"
                palette={product.palette}
                variant="tall"
                imageSrc={product.image}
                className="h-full w-full"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <span className="eyebrow">Specifications</span>
            <h2 className="mt-2 font-serif text-[36px] font-normal text-ink sm:text-[46px]">
              Engineered for Clean Adhesion &amp; Crisp Print
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal/80">
              Every {product.name.toLowerCase()} batch is tailored to your
              surface material, environment, and dispensing method.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-cream-dark bg-ivory p-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-dark">
                    {spec.label}
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium text-ink">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="btn-primary btn-md">
                Get Quote
              </Link>
              <a
                href={whatsappLink(`Hello! Please send a swatch of ${product.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost btn-md"
              >
                Request Swatch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Applications + Studio Difference — bg-cream */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <span className="eyebrow">Applications</span>
            <h2 className="mt-2 font-serif text-[36px] font-normal text-ink sm:text-[44px]">
              Where {product.shortName} Shines
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {APPLICATIONS.map((app) => (
              <div
                key={app}
                className="rounded-xl border border-cream-dark bg-white px-5 py-4 text-center font-serif text-lg font-medium text-ink shadow-soft"
              >
                {app}
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <span className="eyebrow">Studio Difference</span>
            <h2 className="mt-2 font-serif text-[36px] font-normal text-ink sm:text-[44px]">
              Built for Reliable Print Runs
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DIFFERENCES.map((d, i) => (
              <div
                key={d.title}
                className="rounded-2xl border border-cream-dark bg-white p-6 shadow-soft"
              >
                <span className="font-mono text-xs text-gold-dark">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 6-Step Print Process — bg-ink */}
      <section className="bg-ink py-20 text-cream lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <span className="eyebrow-light">Print Workflow</span>
            <h2 className="mt-2 font-serif text-[36px] font-normal sm:text-[44px]">
              Six Precision Steps
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {MFG_STEPS.map((s) => (
              <div
                key={s.num}
                className="rounded-2xl border border-white/10 bg-ink-light p-5"
              >
                <span className="font-mono text-xs text-gold">{s.num}</span>
                <h3 className="mt-2 font-serif text-xl font-medium text-cream">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-cream/65">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Gallery Lightbox + FAQ — bg-white */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <span className="eyebrow">Gallery</span>
            <h2 className="mt-2 font-serif text-[36px] font-normal text-ink sm:text-[44px]">
              Detail Showcase
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gallerySlides.map((slide) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setLightboxItem(slide.title)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-cream-dark text-left"
              >
                <LabelArtwork
                  title={slide.title}
                  subtitle={product.shortName}
                  palette={slide.palette}
                  imageSrc={slide.image}
                  className="h-full w-full"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-ink/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream opacity-0 transition-opacity group-hover:opacity-100">
                  View
                </span>
              </button>
            ))}
          </div>

          <div className="mx-auto mt-24 max-w-3xl">
            <div className="text-center">
              <span className="eyebrow">Product FAQ</span>
              <h2 className="mt-2 font-serif text-[36px] font-normal text-ink sm:text-[44px]">
                Common Questions
              </h2>
            </div>
            <div className="mt-10">
              <Accordion items={PRODUCT_FAQS} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Related Products — bg-ivory */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Related Formats</span>
              <h2 className="mt-2 font-serif text-[34px] font-normal text-ink">
                More Tags, Labels &amp; Stickers
              </h2>
            </div>
            <Link href="/products" className="text-sm font-semibold text-gold-dark hover:text-ink">
              All 15 Products →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/products/${r.slug}`}
                className="group overflow-hidden rounded-xl border border-cream-dark bg-white shadow-soft"
              >
                <div className="aspect-[4/3]">
                  <LabelArtwork
                    title={r.shortName}
                    subtitle={r.category}
                    palette={r.palette}
                    variant="square"
                    imageSrc={r.image}
                    className="h-full w-full"
                  />
                </div>
                <div className="p-4">
                  <p className="font-serif text-lg font-medium text-ink group-hover:text-gold-dark">
                    {r.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final CTA Banner + Prev/Next — bg-ink */}
      <section className="border-b border-white/10 bg-ink py-20 text-center text-cream">
        <div className="mx-auto max-w-2xl px-6">
          <span className="eyebrow-light">Start Printing</span>
          <h2 className="mt-3 font-serif text-[38px] font-normal leading-tight sm:text-[48px]">
            Ready to Order Custom Tags &amp; Stickers?
          </h2>
          <p className="mt-4 text-[15px] text-cream/75">
            Preview your layout interactively or request a sample swatch pack to
            test adhesion firsthand.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setDesignerOpen(true)}
              className="btn-primary btn-lg"
            >
              Customize Label / Tag
            </button>
            <Link href="/#contact" className="btn-ghost-white btn-lg">
              Request Sample Pack
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-5xl items-center justify-between border-t border-white/10 px-6 pt-8 text-sm">
          <Link
            href={`/products/${prevProduct.slug}`}
            className="inline-flex items-center gap-2 text-cream/75 hover:text-gold-light"
          >
            <ArrowLeft className="h-4 w-4" />
            {prevProduct.name}
          </Link>
          <Link
            href={`/products/${nextProduct.slug}`}
            className="inline-flex items-center gap-2 text-cream/75 hover:text-gold-light"
          >
            {nextProduct.name}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <LabelDesignerModal
        open={designerOpen}
        onClose={() => setDesignerOpen(false)}
        productName={product.name}
      />

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-gold/30"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/80 text-cream hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[16/10]">
              <LabelArtwork
                title={lightboxItem}
                subtitle={product.name}
                palette={product.palette}
                imageSrc={
                  gallerySlides.find((s) => s.title === lightboxItem)?.image
                }
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
