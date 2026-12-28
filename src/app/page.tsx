import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Globe2,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import Accordion from "@/components/Accordion";
import ContactForm from "@/components/ContactForm";
import LabelArtwork from "@/components/LabelArtwork";
import ProductCarousel from "@/components/ProductCarousel";
import {
  CAPABILITY_MARQUEE,
  CLIENT_BRANDS,
  CRAFT_SHOWCASE,
  HOMEPAGE_FAQS,
  INDUSTRIES,
  LEADERSHIP,
  LOOKBOOK_ITEMS,
  PROCESS_STEPS,
  SITE,
  TESTIMONIALS,
  TRUST_INDICATORS,
  whatsappLink,
} from "@/lib/data";

export default function HomePage() {
  const storyFeatures = [
    {
      icon: ShieldCheck,
      title: "In-House Quality Control",
      desc: "Every batch checked for print sharpness, adhesive tack, and clean die-cuts.",
    },
    {
      icon: Award,
      title: "Waterproof & UV-Safe",
      desc: "Durable vinyl, BOPP, and laminated inks built for moisture and transit.",
    },
    {
      icon: Clock,
      title: "48-Hr Digital Proofs",
      desc: "Rapid die-line and foil previews before full production starts.",
    },
    {
      icon: Leaf,
      title: "Eco Paper Options",
      desc: "Recycled kraft stickers, uncoated cotton hang tags, and clean-peel adhesives.",
    },
  ];

  const trustIcons = [Sparkles, Globe2, Clock, MapPin, Award];

  return (
    <>
      {/* 1. HERO — bg-ink */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink pt-20 text-cream">
        {/* Ambient editorial dark textile background */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 72% 45%, rgba(201,169,110,0.18) 0%, rgba(26,23,20,0.75) 45%, rgba(15,13,10,1) 82%)",
          }}
        />
        <div className="weave-bg-dark pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:px-8">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <span className="sr-only">
              Aurelia Label Studio — Custom Tags, Labels &amp; Stickers Template
            </span>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Tags · Labels · Stickers · Est. 2004
            </div>

            <h1 className="mt-7 font-serif text-[52px] font-normal leading-[1.04] tracking-[-0.02em] text-cream sm:text-[68px] lg:text-[76px]">
              Precision{" "}
              <span className="italic text-gold">Tags, Labels</span> &amp; Stickers.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Custom die-cut vinyl stickers, waterproof roll labels, foil-stamped
              hang tags, clear bottle labels, barcode rolls, and tamper-evident
              security seals built with placeholder data for any brand.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="#contact" className="btn-primary btn-lg">
                Request Sample Pack
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#craft" className="btn-ghost-white btn-lg">
                Explore Finishes
              </Link>
            </div>

            {/* 3-Column KPI Strip */}
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="font-serif text-3xl font-medium text-cream sm:text-4xl">
                  350+
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                  Demo Clients
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-cream sm:text-4xl">
                  25M+
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                  Units / Year
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-cream sm:text-4xl">
                  20+
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                  Years Craft
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Label Composition */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative mx-auto max-w-md">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-gold/25 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
                <LabelArtwork
                  title="Foil Hang Tag"
                  subtitle="HOT FOIL · 600 GSM"
                  palette="dark"
                  variant="tall"
                  className="h-full w-full"
                />
              </div>
              {/* Floating Secondary Swatch */}
              <div className="absolute -bottom-6 -left-8 w-44 rounded-xl border border-gold/30 bg-ink-light/95 p-4 shadow-2xl backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                  Digital Proof
                </p>
                <p className="mt-1 font-serif text-2xl text-cream">48 Hrs</p>
                <p className="mt-0.5 text-[11px] text-cream/60">
                  Exact die-line mockups
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <a
          href="#trust"
          aria-label="Scroll to content"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-cream/55 transition-colors hover:text-gold sm:flex"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </section>

      {/* 2. CAPABILITY MARQUEE — bg-ink */}
      <div className="marquee-wrap overflow-hidden border-y border-gold/15 bg-ink py-4">
        <div className="marquee-track flex items-center gap-8">
          {[...CAPABILITY_MARQUEE, ...CAPABILITY_MARQUEE].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex shrink-0 items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-cream/80"
            >
              {item}
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. TRUST INDICATORS BAR — bg-cream */}
      <section
        id="trust"
        aria-label="Trust indicators"
        className="border-b border-cream-dark bg-cream"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-4 px-6 py-5 lg:px-8">
          {TRUST_INDICATORS.map((item, idx) => {
            const Icon = trustIcons[idx];
            return (
              <div
                key={item.label}
                className="flex items-center gap-2.5 text-sm text-charcoal"
              >
                <Icon className="h-4 w-4 shrink-0 text-gold-dark" />
                <span className="font-medium text-ink">{item.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. OUR STORY (#about) — bg-ivory */}
      <section id="about" className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-ink sm:text-[50px]">
              Built for Tags, Labels &amp; Stickers
            </h2>
            <p className="mt-6 text-[15px] leading-[1.7] text-charcoal/85 sm:text-base">
              Placeholder company story: Aurelia Label Studio focuses purely on
              custom adhesive stickers, waterproof product labels, barcode
              rolls, security seals, and foil-stamped paper tags.
            </p>
            <p className="mt-4 text-[15px] leading-[1.7] text-charcoal/85 sm:text-base">
              Every tag and sticker is engineered for sharp micro-typography,
              reliable adhesion, and crisp die-cut contours—ready for jars,
              boxes, bottles, mailers, and retail displays.
            </p>
            <p className="mt-5 border-l-2 border-gold pl-4 font-serif text-xl italic text-ink">
              “Small details on every box, bottle, and seal make a lasting
              impression.”
            </p>

            {/* 2x2 Feature Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {storyFeatures.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {f.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal/75">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-cream-dark shadow-soft">
              <LabelArtwork
                title="Embossed Seal"
                subtitle="FOIL & DIE-CUT STUDIO"
                palette="cream"
                variant="tall"
                className="h-full w-full"
              />
            </div>

            {/* Floating Stat Overlay — Hidden on mobile per reference design */}
            <div className="absolute bottom-6 left-6 right-6 hidden grid-cols-3 gap-4 rounded-xl border border-gold/25 bg-ink/90 p-5 text-cream backdrop-blur-md md:grid">
              <div>
                <p className="font-serif text-2xl text-gold-light">25M+</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/65">
                  Units / Year
                </p>
              </div>
              <div className="border-l border-white/10 pl-4">
                <p className="font-serif text-2xl text-gold-light">350+</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/65">
                  Partners
                </p>
              </div>
              <div className="border-l border-white/10 pl-4">
                <p className="font-serif text-2xl text-gold-light">20+</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/65">
                  Years
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRODUCTS SHOWCASE CAROUSEL (#products) — bg-white */}
      <section id="products" className="overflow-hidden bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">What We Make</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-ink sm:text-[50px]">
              Tags, Labels &amp; Stickers for Every Surface
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-charcoal/80 sm:text-base">
              Fifteen focused sticker, label, barcode, seal, and paper tag
              formats available in rolls, sheets, or individual die-cuts.
            </p>
          </div>

          <div className="mt-14">
            <ProductCarousel />
          </div>

          <div className="mt-10 text-center">
            <Link href="/products" className="btn-secondary btn-md">
              View All 15 Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. THE CRAFT (#craft) — bg-ink */}
      <section
        id="craft"
        className="relative overflow-hidden bg-ink py-24 text-cream lg:py-32"
      >
        <div className="weave-bg-dark pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-light">The Craft</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-cream sm:text-[50px]">
              Printed &amp; Die-Cut to Perfection
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-cream/70">
              High-opacity white ink, metallic foil stamping, soft-touch matte
              lamination, and clean kiss-cut edges.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
            {CRAFT_SHOWCASE.map((item) => (
              <div
                key={item.name}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-ink-light"
              >
                <div className="relative aspect-[4/3]">
                  <LabelArtwork
                    title={item.name}
                    subtitle={item.label}
                    palette={item.palette}
                    className="h-full w-full"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 45%, rgba(15,13,10,0.85) 100%)",
                    }}
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                    {item.label}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-normal text-cream">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/70">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Column Stat Strip */}
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-12 md:grid-cols-4">
            {[
              { value: "500 pcs", label: "Low Min Order" },
              { value: "25M+", label: "Stickers / Year" },
              { value: "48 Hrs", label: "Digital Proofs" },
              { value: "UV & Oil Safe", label: "Durable Finish" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-3xl font-medium text-gold-light sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TRUSTED ACROSS INDUSTRIES — bg-cream */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Who We Serve</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-ink sm:text-[50px]">
              Trusted Across Industries
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.title}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-cream-dark shadow-soft"
              >
                <LabelArtwork
                  title={ind.title}
                  subtitle="APPLICATION"
                  palette={ind.palette}
                  imageSrc={"image" in ind ? ind.image : undefined}
                  className="h-full w-full"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(15,13,10,0.08) 15%, rgba(15,13,10,0.88) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                  <h3 className="font-serif text-2xl font-medium">
                    {ind.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/80">
                    {ind.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PROCESS — FROM BRIEF TO DOORSTEP — bg-ivory */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">How It Works</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-ink sm:text-[50px]">
              From Brief to Doorstep
            </h2>
          </div>

          <div className="relative mt-16">
            {/* Horizontal connecting line on desktop */}
            <div
              className="pointer-events-none absolute left-10 right-10 top-[154px] hidden h-px bg-gold/40 lg:block"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS_STEPS.map((s) => (
                <div key={s.step} className="group flex flex-col items-center text-center">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-cream-dark">
                    <LabelArtwork
                      title={s.title}
                      subtitle={`STEP 0${s.step}`}
                      palette={s.palette}
                      variant="square"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="relative z-10 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-ivory bg-gold font-mono text-sm font-medium text-ink shadow-gold">
                    {s.step}
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. LOOKBOOK — bg-white */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Lookbook</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-ink sm:text-[50px]">
              Our Work in Detail
            </h2>
            <p className="mt-4 text-[15px] text-charcoal/80">
              A closer look at die-cut contours, foil seals, kraft paper stocks,
              clear labels, and thermal barcode rolls.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {LOOKBOOK_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-cream-dark"
              >
                <LabelArtwork
                  title={item.title}
                  subtitle={item.tag}
                  palette={item.palette}
                  variant="square"
                  imageSrc={"image" in item ? item.image : undefined}
                  className="h-full w-full"
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 45%, rgba(15,13,10,0.8) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3.5 text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-gold-light">
                    {item.tag}
                  </p>
                  <p className="font-serif text-lg leading-tight">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CLIENT BRANDS MARQUEE — bg-cream-dark (WCAG Contrast Fixed: text-ink/60) */}
      <section className="marquee-wrap overflow-hidden bg-cream-dark py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <span className="eyebrow">In Good Company</span>
          <h2 className="mt-3 font-serif text-[36px] font-normal leading-[1.12] text-ink sm:text-[46px]">
            Brands That Trust Our Print
          </h2>
        </div>

        <div className="mt-12 overflow-hidden border-y border-ink/10 py-6">
          <ul className="marquee-track-slow flex items-center gap-12">
            {[...CLIENT_BRANDS, ...CLIENT_BRANDS].map((brand, i) => (
              <li
                key={`${brand}-${i}`}
                className="shrink-0 whitespace-nowrap font-serif text-2xl font-normal text-ink/60 transition-colors hover:text-ink"
              >
                {brand}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4 lg:px-8">
          {[
            { value: "350+", label: "Partners" },
            { value: "280+", label: "Repeat Orders" },
            { value: "20+", label: "Years" },
            { value: "25M+", label: "Units / Year" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-3xl font-medium text-ink sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-gold-dark">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. LEADERSHIP — bg-ink */}
      <section className="bg-ink py-24 text-cream lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow-light">The People</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-cream sm:text-[50px]">
              Built by Hand &amp; Heart
            </h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
            {LEADERSHIP.map((person) => (
              <div
                key={person.name}
                className="rounded-2xl border border-gold/20 bg-ink-light p-8 sm:p-10"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-gold/10 font-serif text-2xl font-medium text-gold-light">
                  {person.initials}
                </div>
                <h3 className="mt-6 font-serif text-3xl font-normal text-cream">
                  {person.name}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                  {person.role}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-cream/75">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. TESTIMONIALS — bg-ivory */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Kind Words</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-ink sm:text-[50px]">
              What Brands Say
            </h2>
            <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-charcoal">
              <div className="flex items-center gap-0.5 text-gold-dark">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-ink">4.9 / 5 rating</span>
              <span>· 127+ reviews · 500+ brands</span>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.author}
                className="flex flex-col justify-between rounded-2xl border border-cream-dark bg-white p-8 shadow-soft"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-serif text-5xl leading-none text-gold"
                  >
                    “
                  </span>
                  <blockquote className="mt-2 text-[15px] leading-relaxed text-charcoal/90">
                    {t.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-7 flex items-end justify-between gap-4 border-t border-cream-dark pt-5">
                  <div>
                    <p className="font-serif text-xl font-medium text-ink">
                      {t.author}
                    </p>
                    <p className="text-xs text-charcoal/70">{t.company}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-gold/40 bg-cream px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-gold-dark">
                    {t.category}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ ACCORDION (#faq) — bg-white */}
      <section id="faq" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center">
            <span className="eyebrow">Questions</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-ink sm:text-[50px]">
              Frequently Asked
            </h2>
          </div>

          <div className="mt-12">
            <Accordion items={HOMEPAGE_FAQS} defaultOpenIndex={0} />
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-charcoal/75">
              Still have a question?{" "}
              <a
                href={whatsappLink(
                  "Hello! I have a quick question about custom tags, labels, or stickers."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-dark underline decoration-gold underline-offset-4 hover:text-ink"
              >
                Message us on WhatsApp
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 14. CONTACT & INQUIRY (#contact) — bg-cream */}
      <section id="contact" className="bg-cream py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className="eyebrow">Get In Touch</span>
            <h2 className="mt-3 font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.015em] text-ink sm:text-[50px]">
              Request Your Sample Kit
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-charcoal/85">
              Inspect matte vinyl, clear BOPP, recycled kraft stickers, gold
              foil seals, and heavy paper hang tags firsthand. Request a sample
              pack tailored to your container or box.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-white text-gold-dark shadow-soft">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                    WhatsApp / Call
                  </p>
                  <a
                    href={SITE.phoneHref}
                    className="mt-0.5 block font-serif text-2xl text-ink hover:text-gold-dark"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-white text-gold-dark shadow-soft">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-0.5 block break-all text-base font-medium text-ink hover:text-gold-dark"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-white text-gold-dark shadow-soft">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                    Factory
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-charcoal/85">
                    {SITE.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-xs text-charcoal/75">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 border border-cream-dark">
                <CheckCircle2 className="h-3.5 w-3.5 text-gold-dark" />
                No-obligation quote
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 border border-cream-dark">
                <MessageCircle className="h-3.5 w-3.5 text-gold-dark" />
                Replies within 1 business day
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
