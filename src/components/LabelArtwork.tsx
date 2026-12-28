import Image from "next/image";

export type ArtworkPalette =
  | "dark"
  | "cream"
  | "gold"
  | "slate"
  | "leather"
  | "sage";

interface LabelArtworkProps {
  title: string;
  subtitle?: string;
  palette: ArtworkPalette;
  variant?: "card" | "hero" | "tall" | "square" | "wide";
  imageSrc?: string;
  className?: string;
}

const PALETTE_STYLES: Record<
  ArtworkPalette,
  {
    bg: string;
    cardBg: string;
    border: string;
    text: string;
    accent: string;
    orb: string;
  }
> = {
  dark: {
    bg: "linear-gradient(145deg, #171410 0%, #0F0D0A 60%, #201A12 100%)",
    cardBg: "linear-gradient(145deg, #1E1913 0%, #100D0A 100%)",
    border: "rgba(201,169,110,0.48)",
    text: "#F7F3EB",
    accent: "#C9A96E",
    orb: "rgba(201,169,110,0.18)",
  },
  cream: {
    bg: "linear-gradient(145deg, #F7F3EB 0%, #EBE3D4 60%, #DDD4C0 100%)",
    cardBg: "linear-gradient(145deg, #FFFFFF 0%, #F5EFE3 100%)",
    border: "rgba(122,95,35,0.28)",
    text: "#0F0D0A",
    accent: "#7A5F23",
    orb: "rgba(201,169,110,0.24)",
  },
  gold: {
    bg: "linear-gradient(145deg, #241C11 0%, #120E09 55%, #302413 100%)",
    cardBg: "linear-gradient(135deg, #EBDAB8 0%, #C9A96E 65%, #B18C4E 100%)",
    border: "rgba(15,13,10,0.24)",
    text: "#0F0D0A",
    accent: "#0F0D0A",
    orb: "rgba(232,213,176,0.24)",
  },
  slate: {
    bg: "linear-gradient(145deg, #202428 0%, #121417 60%, #2A2E34 100%)",
    cardBg: "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)",
    border: "rgba(232,213,176,0.34)",
    text: "#F7F3EB",
    accent: "#E8D5B0",
    orb: "rgba(201,169,110,0.14)",
  },
  leather: {
    bg: "linear-gradient(145deg, #C9A980 0%, #A9865B 60%, #8C6B43 100%)",
    cardBg: "linear-gradient(145deg, #E3CCA8 0%, #C4A274 100%)",
    border: "rgba(46,32,16,0.28)",
    text: "#23170B",
    accent: "#3B2611",
    orb: "rgba(247,243,235,0.22)",
  },
  sage: {
    bg: "linear-gradient(145deg, #EAE6DA 0%, #DAD4C4 60%, #CBC3B0 100%)",
    cardBg: "linear-gradient(145deg, #FCFAF5 0%, #EDE7DA 100%)",
    border: "rgba(122,95,35,0.30)",
    text: "#1A1714",
    accent: "#7A5F23",
    orb: "rgba(122,95,35,0.14)",
  },
};

export default function LabelArtwork({
  title,
  subtitle = "TAG · LABEL · STICKER",
  palette,
  variant = "card",
  imageSrc,
  className = "",
}: LabelArtworkProps) {
  const s = PALETTE_STYLES[palette];

  if (imageSrc) {
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{ background: s.bg }}
      >
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="img-zoom object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,13,10,0.06) 0%, rgba(15,13,10,0.38) 100%)",
          }}
        />
      </div>
    );
  }

  const isTag = title.toLowerCase().includes("tag");
  const isSeal = title.toLowerCase().includes("seal");

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: s.bg }}
      aria-label={title}
    >
      {/* Subtle studio dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(rgba(201,169,110,0.35) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Ambient studio rim glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full blur-3xl"
        style={{ background: s.orb }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full blur-3xl"
        style={{ background: s.orb }}
      />

      {/* Tactile Tag / Seal / Die-Cut Sticker Mockup */}
      <div className="img-zoom absolute inset-0 flex items-center justify-center p-6">
        <div
          className={`relative flex flex-col items-center justify-center text-center shadow-[0_20px_44px_rgba(0,0,0,0.28)] backdrop-blur-sm ${
            isSeal
              ? "aspect-square w-[64%] max-w-[185px] rounded-full p-5"
              : isTag
                ? "w-[62%] max-w-[190px] rounded-xl px-5 pb-7 pt-10"
                : variant === "tall"
                  ? "w-[68%] max-w-[245px] rounded-2xl px-6 py-10"
                  : variant === "square"
                    ? "w-[74%] max-w-[190px] rounded-xl px-4 py-6"
                    : "w-[74%] max-w-[255px] rounded-xl px-6 py-7"
          }`}
          style={{
            background: s.cardBg,
            border: `1.5px solid ${s.border}`,
            transform: isSeal
              ? "rotate(-6deg)"
              : isTag
                ? "rotate(3deg)"
                : "rotate(-2.5deg)",
          }}
        >
          {/* Die-cut outer peel ring for seals/stickers */}
          {isSeal && (
            <span
              className="pointer-events-none absolute inset-2 rounded-full border border-dashed opacity-65"
              style={{ borderColor: s.accent }}
            />
          )}

          {/* Punched eyelet hole for hang tags */}
          {isTag && (
            <>
              <span
                className="pointer-events-none absolute left-1/2 top-3.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2"
                style={{
                  borderColor: s.accent,
                  background: "rgba(15,13,10,0.35)",
                }}
              />
              <span
                className="pointer-events-none absolute -top-8 left-1/2 h-11 w-[1.5px] -translate-x-1/2 opacity-60"
                style={{ background: s.accent }}
              />
            </>
          )}

          <span
            className="font-mono text-[8px] uppercase tracking-[0.22em] opacity-80"
            style={{ color: s.accent }}
          >
            {subtitle}
          </span>
          <span
            className={`mt-1.5 font-serif font-medium leading-tight ${
              variant === "square" || isSeal ? "text-base" : "text-xl sm:text-2xl"
            }`}
            style={{ color: s.text }}
          >
            {title}
          </span>
          <span
            className="mt-2.5 h-px w-10 opacity-45"
            style={{ background: s.accent }}
          />
        </div>
      </div>
    </div>
  );
}
