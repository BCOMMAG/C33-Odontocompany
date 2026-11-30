"use client";

interface GeometricLinesProps {
  variant?:
    | "pillars"
    | "treatments"
    | "clinic"
    | "reviews"
    | "blog"
    | "faq"
    | "contact"
    | "links";
  forceDark?: boolean;
  className?: string;
}

export function GeometricLines({
  variant = "pillars",
  forceDark = false,
  className = "",
}: GeometricLinesProps) {
  const strokeTone = forceDark
    ? "text-[#4AB426]/[0.16]"
    : "text-[#1B5E20]/[0.09] dark:text-[#4AB426]/[0.13]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-0 ${strokeTone} ${className}`}
    >
      {variant === "pillars" && (
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 460"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="25%" y1="0" x2="25%" y2="460" stroke="currentColor" strokeWidth="0.8" />
          <line x1="50%" y1="0" x2="50%" y2="460" stroke="currentColor" strokeWidth="0.8" />
          <line x1="75%" y1="0" x2="75%" y2="460" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="50%" cy="50%" r="185" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 8" />
          <circle cx="12%" cy="15%" r="120" stroke="currentColor" strokeWidth="0.6" />
        </svg>
      )}

      {variant === "treatments" && (
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="8%" y1="0" x2="8%" y2="820" stroke="currentColor" strokeWidth="0.7" />
          <line x1="92%" y1="0" x2="92%" y2="820" stroke="currentColor" strokeWidth="0.7" />
          <path d="M0 150 L1440 150 M0 670 L1440 670" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 8" />
          <polygon points="720,70 1010,410 720,750 430,410" stroke="currentColor" strokeWidth="0.65" />
        </svg>
      )}

      {variant === "clinic" && (
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 860"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect x="64" y="70" width="520" height="700" rx="24" stroke="currentColor" strokeWidth="0.7" />
          <line x1="220" y1="0" x2="220" y2="860" stroke="currentColor" strokeWidth="0.65" />
          <line x1="0" y1="710" x2="1440" y2="710" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 7" />
          <circle cx="1230" cy="210" r="260" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="1230" cy="210" r="170" stroke="currentColor" strokeWidth="0.55" strokeDasharray="3 7" />
        </svg>
      )}

      {variant === "reviews" && (
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 680"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="190" cy="340" r="230" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="1250" cy="340" r="230" stroke="currentColor" strokeWidth="0.7" />
          <line x1="720" y1="30" x2="720" y2="650" stroke="currentColor" strokeWidth="0.65" strokeDasharray="3 7" />
        </svg>
      )}

      {variant === "blog" && (
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="33.3%" y1="0" x2="33.3%" y2="820" stroke="currentColor" strokeWidth="0.65" />
          <line x1="66.6%" y1="0" x2="66.6%" y2="820" stroke="currentColor" strokeWidth="0.65" />
          <rect x="56" y="56" width="1328" height="708" rx="20" stroke="currentColor" strokeWidth="0.55" />
        </svg>
      )}

      {variant === "faq" && (
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="42%" y1="0" x2="42%" y2="760" stroke="currentColor" strokeWidth="0.75" />
          <circle cx="280" cy="340" r="200" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 7" />
          <line x1="42%" y1="210" x2="1380" y2="210" stroke="currentColor" strokeWidth="0.55" />
          <line x1="42%" y1="550" x2="1380" y2="550" stroke="currentColor" strokeWidth="0.55" />
        </svg>
      )}

      {variant === "contact" && (
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 780"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="0" y1="120" x2="1440" y2="120" stroke="currentColor" strokeWidth="0.65" />
          <line x1="560" y1="0" x2="560" y2="780" stroke="currentColor" strokeWidth="0.75" />
          <circle cx="1180" cy="560" r="250" stroke="currentColor" strokeWidth="0.6" />
        </svg>
      )}

      {variant === "links" && (
        <svg
          className="w-full h-full"
          viewBox="0 0 800 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <line x1="50%" y1="0" x2="50%" y2="900" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="400" cy="450" r="300" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 8" />
          <circle cx="400" cy="450" r="180" stroke="currentColor" strokeWidth="0.55" />
          <rect x="44" y="44" width="712" height="812" rx="28" stroke="currentColor" strokeWidth="0.55" />
        </svg>
      )}
    </div>
  );
}
