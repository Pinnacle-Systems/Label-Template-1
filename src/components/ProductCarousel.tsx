"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import LabelArtwork from "./LabelArtwork";
import { PRODUCTS } from "@/lib/data";

export default function ProductCarousel() {
  const [index, setIndex] = useState(0);
  const total = PRODUCTS.length;
  const current = PRODUCTS[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const counterText = `${String(index + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <div
      className="mx-auto max-w-5xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="Products showcase"
    >
      <div className="overflow-hidden rounded-2xl border border-cream-dark bg-ivory shadow-soft">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <Link
              href={`/products/${current.slug}`}
              className="group grid grid-cols-1 md:grid-cols-12"
            >
              <div className="relative aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[420px]">
                <LabelArtwork
                  title={current.name}
                  subtitle={current.accentLabel}
                  palette={current.palette}
                  imageSrc={current.image}
                  className="h-full w-full"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:col-span-5 md:p-10">
                <span className="eyebrow">{current.category}</span>
                <h3 className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
                  {current.name}
                </h3>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-gold-dark">
                  {current.tags.join(" · ")}
                </p>
                <p className="mt-5 text-[15px] leading-relaxed text-charcoal/85">
                  {current.description}
                </p>
                <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-gold-dark">
                  Explore {current.shortName}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous product"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-white text-ink transition-colors hover:border-gold hover:bg-cream hover:text-gold-dark"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <span
          aria-live="polite"
          className="min-w-[72px] text-center font-mono text-sm tracking-[0.16em] text-charcoal"
        >
          {counterText}
        </span>

        <button
          type="button"
          onClick={next}
          aria-label="Next product"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-white text-ink transition-colors hover:border-gold hover:bg-cream hover:text-gold-dark"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
