import { numberColor, type ClubColors } from "@/lib/club-colors";

// Maillot aux couleurs du club, avec le numéro du joueur sur la poitrine.
export default function Jersey({ number, colors, className = "size-10" }: { number: number; colors: ClubColors; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" role="img" aria-label={`Maillot numéro ${number}`} className={`${className} shrink-0`}>
      {/* corps et manches */}
      <path
        d="M14 4 L8 6 L2 12 L7 18 L11 15.5 L11 36 L29 36 L29 15.5 L33 18 L38 12 L32 6 L26 4 C24 7 16 7 14 4 Z"
        fill={colors.main}
        stroke="#0E1B2C"
        strokeOpacity="0.35"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      {/* poignets et col */}
      <path d="M2 12 L7 18 M38 12 L33 18" stroke={colors.trim} strokeWidth="2.6" fill="none" />
      <path d="M14 4 C16 8.5 24 8.5 26 4" stroke={colors.trim} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* numéro */}
      <text
        x="20"
        y="28.5"
        textAnchor="middle"
        fontSize={number >= 10 ? 14 : 16}
        fontWeight="700"
        fill={numberColor(colors.main)}
        className="font-display"
      >
        {number}
      </text>
    </svg>
  );
}
