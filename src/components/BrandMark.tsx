interface BrandMarkProps {
  className?: string;
}

export default function BrandMark({ className = "h-10 w-10" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="10"
        fill="#0F0D0A"
        stroke="#C9A96E"
        strokeWidth="1.5"
      />
      <rect
        x="6.5"
        y="6.5"
        width="35"
        height="35"
        rx="7"
        stroke="#C9A96E"
        strokeWidth="0.75"
        strokeDasharray="2.5 2.5"
        opacity="0.7"
      />
      <circle
        cx="24"
        cy="12"
        r="2"
        fill="#C9A96E"
        opacity="0.85"
      />
      <text
        x="24"
        y="30"
        textAnchor="middle"
        fill="#E8D5B0"
        fontSize="14"
        fontWeight="600"
        letterSpacing="1.2"
        style={{ fontFamily: "Georgia, serif" }}
      >
        AL
      </text>
    </svg>
  );
}
