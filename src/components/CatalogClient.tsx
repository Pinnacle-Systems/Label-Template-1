"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Grid3x3, LayoutGrid } from "lucide-react";
import LabelArtwork from "./LabelArtwork";
import { CATEGORIES, PRODUCTS, ProductCategory } from "@/lib/data";

export default function CatalogClient() {
  const [category, setCategory] = useState<ProductCategory>("All");
  const [cols, setCols] = useState<3 | 4>(3);

  const filtered =
    category === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-[0.06em] transition-colors ${
                active
                  ? "bg-ink text-cream"
                  : "border border-cream-dark bg-white text-charcoal hover:border-gold hover:text-gold-dark"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className="mt-8 flex items-center justify-between border-y border-cream-dark py-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-charcoal/75">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>

        <div className="hidden items-center gap-1.5 sm:flex">
          <button
            type="button"
            onClick={() => setCols(3)}
            aria-label="3 column grid"
            aria-pressed={cols === 3}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
              cols === 3
                ? "border-ink bg-ink text-cream"
                : "border-cream-dark bg-white text-charcoal hover:border-gold"
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setCols(4)}
            aria-label="4 column grid"
            aria-pressed={cols === 4}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
              cols === 4
                ? "border-ink bg-ink text-cream"
                : "border-cream-dark bg-white text-charcoal hover:border-gold"
            }`}
          >
            <Grid3x3 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Grid */}
      <div
        className={`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
          cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {filtered.map((p) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-cream-dark bg-white shadow-soft transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(15,13,10,0.09)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <LabelArtwork
                title={p.name}
                subtitle={p.accentLabel}
                palette={p.palette}
                imageSrc={p.image}
                className="h-full w-full"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <span className="eyebrow">{p.category}</span>
              <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                {p.name}
              </h2>
              <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-charcoal/80">
                {p.description}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-gold-dark">
                View Details
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
