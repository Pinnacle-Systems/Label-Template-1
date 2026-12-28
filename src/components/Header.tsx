"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import BrandMark from "./BrandMark";
import { PRODUCTS, SITE } from "@/lib/data";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  const solidHeader = !isHome || scrolled;
  const colOne = PRODUCTS.slice(0, 8);
  const colTwo = PRODUCTS.slice(8, 15);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 h-20 transition-all duration-300 ${
          solidHeader
            ? "border-b border-cream-dark bg-white/95 text-ink shadow-soft backdrop-blur-md"
            : "bg-transparent text-cream"
        }`}
      >
        <nav
          className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-8"
          aria-label="Primary navigation"
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 focus-visible:rounded-lg"
            aria-label={`${SITE.name} ${SITE.est}`}
          >
            <BrandMark className="h-10 w-10" />
            <div className="hidden flex-col leading-none sm:flex">
              <span
                className={`font-serif text-[21px] font-semibold tracking-tight transition-colors ${
                  solidHeader ? "text-ink" : "text-cream"
                }`}
              >
                {SITE.name}
              </span>
              <span
                className={`mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  solidHeader ? "text-gold-dark" : "text-gold"
                }`}
              >
                {SITE.est}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            <Link
              href="/"
              className={`text-sm font-medium tracking-[0.02em] transition-colors ${
                solidHeader
                  ? "text-charcoal hover:text-gold-dark"
                  : "text-cream/90 hover:text-gold-light"
              }`}
            >
              Home
            </Link>

            {/* Products Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <Link
                href="/products"
                className={`inline-flex items-center gap-1 py-2 text-sm font-medium tracking-[0.02em] transition-colors ${
                  solidHeader
                    ? "text-charcoal hover:text-gold-dark"
                    : "text-cream/90 hover:text-gold-light"
                }`}
                aria-haspopup="menu"
                aria-expanded={megaOpen}
              >
                Products
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                />
              </Link>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    role="menu"
                    className="absolute -left-24 top-full w-[520px] pt-2"
                  >
                    <div className="rounded-2xl border border-cream-dark bg-white p-6 text-ink shadow-[0_20px_50px_rgba(15,13,10,0.14)]">
                      <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                        <div className="flex flex-col gap-1">
                          {colOne.map((p) => (
                            <Link
                              key={p.slug}
                              href={`/products/${p.slug}`}
                              role="menuitem"
                              className="group flex items-center justify-between rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-cream hover:text-ink"
                            >
                              <span>{p.name}</span>
                              <ArrowRight className="h-3.5 w-3.5 text-gold-dark opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </Link>
                          ))}
                        </div>
                        <div className="flex flex-col gap-1">
                          {colTwo.map((p) => (
                            <Link
                              key={p.slug}
                              href={`/products/${p.slug}`}
                              role="menuitem"
                              className="group flex items-center justify-between rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-cream hover:text-ink"
                            >
                              <span>{p.name}</span>
                              <ArrowRight className="h-3.5 w-3.5 text-gold-dark opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4 border-t border-cream-dark pt-4">
                        <Link
                          href="/products"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-gold-dark transition-colors hover:text-ink"
                        >
                          View all 15 products
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/#about"
              className={`text-sm font-medium tracking-[0.02em] transition-colors ${
                solidHeader
                  ? "text-charcoal hover:text-gold-dark"
                  : "text-cream/90 hover:text-gold-light"
              }`}
            >
              About
            </Link>
            <Link
              href="/#contact"
              className={`text-sm font-medium tracking-[0.02em] transition-colors ${
                solidHeader
                  ? "text-charcoal hover:text-gold-dark"
                  : "text-cream/90 hover:text-gold-light"
              }`}
            >
              Contact
            </Link>
            <Link href="/#contact" className="btn-primary btn-sm px-5">
              Get Free Quote
            </Link>
          </div>

          {/* Mobile / Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
              solidHeader
                ? "border-ink/15 text-ink hover:bg-cream"
                : "border-cream/25 text-cream hover:bg-white/10"
            }`}
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </header>

      {/* Full-Screen Dark Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink text-cream lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div className="flex h-20 items-center justify-between border-b border-gold/15 px-6">
              <div className="flex items-center gap-3">
                <BrandMark className="h-9 w-9" />
                <span className="font-serif text-lg font-medium text-cream">
                  {SITE.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8">
              <div className="flex flex-col gap-2">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-4 font-serif text-3xl text-cream"
                >
                  Home
                </Link>

                <div className="border-b border-white/10 py-4">
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((v) => !v)}
                    className="flex w-full items-center justify-between font-serif text-3xl text-cream"
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`h-6 w-6 text-gold transition-transform ${
                        mobileProductsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileProductsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 grid grid-cols-1 gap-2 pl-2">
                          <Link
                            href="/products"
                            onClick={() => setMobileOpen(false)}
                            className="py-1.5 text-sm font-semibold text-gold"
                          >
                            All 15 Products →
                          </Link>
                          {PRODUCTS.map((p) => (
                            <Link
                              key={p.slug}
                              href={`/products/${p.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="py-1 text-sm text-cream/75 hover:text-gold-light"
                            >
                              {p.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  href="/#about"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-4 font-serif text-3xl text-cream"
                >
                  About
                </Link>
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-4 font-serif text-3xl text-cream"
                >
                  Contact
                </Link>
              </div>

              <div className="mt-10">
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary btn-lg w-full"
                >
                  Get Free Quote
                </Link>
                <p className="mt-6 text-center text-xs tracking-[0.15em] text-cream/50">
                  {SITE.phoneDisplay} · {SITE.email}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
