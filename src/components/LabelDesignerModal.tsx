"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { whatsappLink } from "@/lib/data";

interface LabelDesignerModalProps {
  open: boolean;
  onClose: () => void;
  productName?: string;
}

const SIZES = ["40×40 mm", "50×50 mm", "75×50 mm", "90×50 mm", "100×150 mm", "Custom size"];
const FORMATS = ["Die-Cut Single", "Roll Format", "Kiss-Cut Sheet", "Hang Tag"];
const COLOURS = [
  { name: "Obsidian Matte", bg: "#0F0D0A", text: "#E8D5B0", border: "#C9A96E" },
  { name: "Warm Cream", bg: "#F7F3EB", text: "#0F0D0A", border: "#7A5F23" },
  { name: "Crystal White", bg: "#FFFFFF", text: "#1A1714", border: "#2E2C28" },
  { name: "Antique Gold Foil", bg: "#C9A96E", text: "#0F0D0A", border: "#0F0D0A" },
  { name: "Frosted Clear", bg: "#262A2F", text: "#F7F3EB", border: "#C9A96E" },
  { name: "Recycled Kraft", bg: "#B8956A", text: "#1E1409", border: "#4A301F" },
];
const QUANTITIES = ["500 pcs", "1,000 pcs", "5,000 pcs", "10,000+ pcs"];
const STEPS = [
  "Size & Format",
  "Stock & Colour",
  "Shape / Emblem",
  "Text",
  "Text style",
  "Quantity",
  "Your details",
];

export default function LabelDesignerModal({
  open,
  onClose,
  productName = "Custom Labels & Stickers",
}: LabelDesignerModalProps) {
  const [step, setStep] = useState(0);
  const [size, setSize] = useState(SIZES[1]);
  const [fold, setFold] = useState(FORMATS[0]);
  const [colour, setColour] = useState(COLOURS[0]);
  const [logoStyle, setLogoStyle] = useState("Circle emblem");
  const [brandText, setBrandText] = useState("NORTHBEAN");
  const [subText, setSubText] = useState("CUSTOM STICKER · EST. 2026");
  const [fontStyle, setFontStyle] = useState<"serif" | "sans" | "mono">("serif");
  const [qty, setQty] = useState(QUANTITIES[0]);
  const [contact, setContact] = useState({ name: "", phone: "" });

  const summaryMsg = `Hello! Demo preview from Aurelia Label Studio configurator:\n• Product: ${productName}\n• Size: ${size}\n• Format: ${fold}\n• Stock/Colour: ${colour.name}\n• Emblem: ${logoStyle}\n• Text: ${brandText} (${subText})\n• Quantity: ${qty}\n• Name: ${contact.name || "—"} | Phone: ${contact.phone || "—"}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Label Designer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-gold/25 bg-ink text-cream shadow-2xl lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close label designer"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 bg-ink/80 text-cream hover:border-gold hover:text-gold"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Live Preview Pane */}
            <div className="weave-bg-dark flex flex-col items-center justify-between border-b border-white/10 p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="w-full">
                <p className="eyebrow-light">Live Sticker &amp; Tag Preview</p>
                <p className="mt-1 font-mono text-xs text-cream/55">
                  {size} · {fold}
                </p>
              </div>

              <div className="my-10 flex w-full items-center justify-center">
                <div
                  className="relative flex min-h-[126px] w-full max-w-[300px] flex-col items-center justify-center rounded-[4px] px-7 py-6 text-center shadow-[0_24px_50px_rgba(0,0,0,0.45)] transition-all duration-300"
                  style={{
                    backgroundColor: colour.bg,
                    border: `1.5px solid ${colour.border}`,
                    color: colour.text,
                  }}
                >
                  <span
                    className="pointer-events-none absolute bottom-2 left-2.5 top-2 border-l border-dashed opacity-55"
                    style={{ borderColor: colour.border }}
                  />
                  <span
                    className="pointer-events-none absolute bottom-2 right-2.5 top-2 border-r border-dashed opacity-55"
                    style={{ borderColor: colour.border }}
                  />
                  {logoStyle !== "Text only" && (
                    <span
                      className="mb-2 inline-flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-semibold"
                      style={{ borderColor: colour.border }}
                    >
                      ◆
                    </span>
                  )}
                  <span
                    className={`leading-tight tracking-[0.14em] ${
                      fontStyle === "serif"
                        ? "font-serif text-xl font-semibold"
                        : fontStyle === "mono"
                          ? "font-mono text-base font-medium"
                          : "font-sans text-base font-bold uppercase"
                    }`}
                  >
                    {brandText || "YOUR BRAND"}
                  </span>
                  {subText && (
                    <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] opacity-75">
                      {subText}
                    </span>
                  )}
                </div>
              </div>

              <div className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs text-cream/70">
                <div className="flex justify-between">
                  <span>Colourway</span>
                  <span className="text-cream">{colour.name}</span>
                </div>
                <div className="mt-1.5 flex justify-between">
                  <span>Target Volume</span>
                  <span className="text-gold">{qty}</span>
                </div>
              </div>
            </div>

            {/* 7-Step Controls Pane */}
            <div className="flex flex-col overflow-y-auto p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between pr-10">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-gold">
                  Step {step + 1} of {STEPS.length}
                </span>
                <span className="text-xs text-cream/55">{STEPS[step]}</span>
              </div>
              {/* Progress bar */}
              <div className="mt-3 flex gap-1.5">
                {STEPS.map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={`Jump to step ${i + 1}: ${label}`}
                    onClick={() => setStep(i)}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      i <= step ? "bg-gold" : "bg-white/15"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-7 flex-1">
                {step === 0 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-serif text-2xl text-cream">
                        Select Dimensions
                      </h3>
                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {SIZES.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSize(s)}
                            className={`rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                              size === s
                                ? "border-gold bg-gold text-ink font-semibold"
                                : "border-white/15 text-cream/80 hover:border-gold/50"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-serif text-xl text-cream">
                        Delivery Format
                      </h4>
                      <div className="mt-3 grid grid-cols-2 gap-2.5">
                        {FORMATS.map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setFold(f)}
                            className={`rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                              fold === f
                                ? "border-gold bg-gold/15 text-gold-light font-semibold"
                                : "border-white/15 text-cream/80 hover:border-gold/50"
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h3 className="font-serif text-2xl text-cream">
                      Choose Stock &amp; Colourway
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {COLOURS.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setColour(c)}
                          className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                            colour.name === c.name
                              ? "border-gold bg-gold/10"
                              : "border-white/15 hover:border-gold/50"
                          }`}
                        >
                          <span
                            className="h-9 w-9 shrink-0 rounded-lg border"
                            style={{
                              backgroundColor: c.bg,
                              borderColor: c.border,
                            }}
                          />
                          <span className="text-sm font-medium text-cream">
                            {c.name}
                          </span>
                          {colour.name === c.name && (
                            <Check className="ml-auto h-4 w-4 text-gold" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="font-serif text-2xl text-cream">
                      Logo Arrangement
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-3">
                      {["Circle emblem", "Diamond badge", "Text only"].map(
                        (l) => (
                          <button
                            key={l}
                            type="button"
                            onClick={() => setLogoStyle(l)}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm ${
                              logoStyle === l
                                ? "border-gold bg-gold/15 font-semibold text-gold-light"
                                : "border-white/15 text-cream/80 hover:border-gold/50"
                            }`}
                          >
                            <span>{l}</span>
                            {logoStyle === l && <Check className="h-4 w-4" />}
                          </button>
                        )
                      )}
                    </div>
                    <p className="mt-4 text-xs text-cream/55">
                      You can attach vector AI/PDF/SVG artwork directly when
                      sending this preview on WhatsApp.
                    </p>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl text-cream">
                      Enter Brand Text
                    </h3>
                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-gold">
                        Primary Brand Name
                      </label>
                      <input
                        type="text"
                        value={brandText}
                        onChange={(e) => setBrandText(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-gold">
                        Sub-caption (Optional)
                      </label>
                      <input
                        type="text"
                        value={subText}
                        onChange={(e) => setSubText(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h3 className="font-serif text-2xl text-cream">
                      Typography Style
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-3">
                      {(
                        [
                          { id: "serif", label: "Editorial Serif (Cormorant)" },
                          { id: "sans", label: "Modern Geometric (DM Sans)" },
                          { id: "mono", label: "Technical Mono (DM Mono)" },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFontStyle(f.id)}
                          className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left ${
                            fontStyle === f.id
                              ? "border-gold bg-gold/15 text-gold-light"
                              : "border-white/15 text-cream/80 hover:border-gold/50"
                          }`}
                        >
                          <span
                            className={
                              f.id === "serif"
                                ? "font-serif text-xl"
                                : f.id === "mono"
                                  ? "font-mono text-sm"
                                  : "font-sans text-sm font-semibold uppercase tracking-widest"
                            }
                          >
                            {f.label}
                          </span>
                          {fontStyle === f.id && <Check className="h-4 w-4" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <h3 className="font-serif text-2xl text-cream">
                      Estimated Quantity
                    </h3>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {QUANTITIES.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => setQty(q)}
                          className={`rounded-xl border px-4 py-4 text-sm font-semibold ${
                            qty === q
                              ? "border-gold bg-gold text-ink"
                              : "border-white/15 text-cream/80 hover:border-gold/50"
                          }`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 6 && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl text-cream">
                      Share Your Details
                    </h3>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={contact.name}
                      onChange={(e) =>
                        setContact({ ...contact, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
                    />
                    <input
                      type="tel"
                      autoComplete="tel"
                      placeholder="WhatsApp / phone number"
                      value={contact.phone}
                      onChange={(e) =>
                        setContact({ ...contact, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
                    />
                    <a
                      href={whatsappLink(summaryMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary btn-lg mt-2 w-full"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Spec on WhatsApp
                    </a>
                  </div>
                )}
              </div>

              {/* Navigation Footer */}
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="btn-ghost-white btn-sm"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>
                {step < STEPS.length - 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setStep((s) => Math.min(STEPS.length - 1, s + 1))
                    }
                    className="btn-primary btn-sm"
                  >
                    Next Step
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
