import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import BrandMark from "./BrandMark";
import { PRODUCTS, SITE, whatsappLink } from "@/lib/data";

export default function Footer() {
  const productsCol1 = PRODUCTS.slice(0, 8);
  const productsCol2 = PRODUCTS.slice(8, 15);

  return (
    <footer className="bg-ink text-cream/70">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-8">
        {/* 5-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.9fr_1.3fr]">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-11 w-11" />
              <div>
                <p className="font-serif text-xl font-semibold text-cream">
                  {SITE.name}
                </p>
                <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.18em] text-gold">
                  Established 1998
                </p>
              </div>
            </Link>
            <p className="mt-5 font-serif text-lg italic text-cream/90">
              “{SITE.tagline}”
            </p>
            <p className="mt-2 text-sm text-cream/55">
              Established 2004 · Bengaluru, India
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink("Hello! I would like to inquire about custom tags, labels, or stickers.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Products Col 1 */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Products
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {productsCol1.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="transition-colors hover:text-cream"
                  >
                    {p.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Products Col 2 */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              More Products
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {productsCol2.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="transition-colors hover:text-cream"
                  >
                    {p.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-cream">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-cream"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="transition-colors hover:text-cream"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="transition-colors hover:text-cream"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Contact
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="leading-relaxed">{SITE.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={SITE.phoneHref}
                  className="transition-colors hover:text-cream"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all transition-colors hover:text-cream"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="pl-6 font-mono text-xs text-cream/50">
                {SITE.domain}
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.legalName} All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="transition-colors hover:text-cream">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms" className="transition-colors hover:text-cream">
              Terms
            </Link>
            <span>·</span>
            <Link href="/products" className="transition-colors hover:text-cream">
              Catalog
            </Link>
          </div>
        </div>

        {/* Subtle Credit Strip */}
        <div className="mt-6 border-t border-white/5 pt-5 text-center text-[11px] text-cream/45">
          Next.js Editorial Template · All names, metrics, and contact details are placeholders
        </div>
      </div>
    </footer>
  );
}
