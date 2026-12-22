import Image from "next/image";
import type { SpotlightFormat, StoryTone, StoryVisual } from "@/data/editorial";
import { TypographicCover } from "@/components/editorial/StoryBits";

/* Distinctive Explore Spotlight signature: a lens mark with an italic wordmark. */
export function SpotlightMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="14.5" cy="9.5" r="3.4" fill="currentColor" />
    </svg>
  );
}

export function SpotlightSignature({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 ${
        tone === "dark" ? "text-white" : "text-ink"
      } ${className}`}
    >
      <span
        className={`inline-flex size-[1.5em] shrink-0 items-center justify-center rounded-[0.52em] ${
          tone === "dark" ? "bg-gold text-maroon-ink" : "bg-maroon text-gold"
        }`}
      >
        <SpotlightMark className="size-[0.86em]" />
      </span>
      <span className="whitespace-nowrap leading-none tracking-[-0.035em]">
        <span className="font-light">Explore</span>{" "}
        <span className={`font-black italic ${tone === "dark" ? "text-gold" : "text-maroon"}`}>
          Spotlight
        </span>
      </span>
    </span>
  );
}

const formatStyles: Record<SpotlightFormat, { light: string; dark: string }> = {
  "Topic of the Week": {
    light: "bg-maroon text-white",
    dark: "bg-maroon text-white ring-1 ring-white/25",
  },
  "Editor's Pick": {
    light: "bg-gold text-maroon-ink",
    dark: "bg-gold text-maroon-ink",
  },
  "Deep Dive": {
    light: "bg-ink text-white",
    dark: "bg-white text-ink",
  },
  "Special Feature": {
    light: "bg-navy text-white",
    dark: "bg-navy text-white ring-1 ring-white/25",
  },
};

export function SpotlightFormatPill({
  format,
  tone = "light",
  className = "",
}: {
  format: SpotlightFormat;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-8 items-center whitespace-nowrap rounded-full px-3.5 text-[12px] font-semibold ${formatStyles[format][tone]} ${className}`}
    >
      {format}
    </span>
  );
}

export function SpotlightStatusPill({
  label,
  tone = "light",
  className = "",
}: {
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-8 items-center whitespace-nowrap rounded-full border px-3.5 text-[12px] font-semibold ${
        tone === "dark"
          ? "border-white/25 bg-white/10 text-white"
          : "border-ink/15 bg-white/70 text-ink"
      } ${className}`}
    >
      {label}
    </span>
  );
}

/* Large cover: an authentic photo or a clearly illustrative typographic cover. */
export function SpotlightCover({
  visual,
  className = "",
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority = false,
}: {
  visual: StoryVisual;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative isolate overflow-hidden bg-paper-2 ${className}`}>
      {visual.kind === "type" ? (
        <TypographicCover display={visual.display} tone={visual.tone} className="h-full w-full" />
      ) : (
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      )}
    </div>
  );
}

const toneThumb: Record<StoryTone, string> = {
  maroon: "bg-maroon text-white",
  ink: "bg-[#15161a] text-white",
  navy: "bg-navy text-white",
  gold: "bg-gold text-maroon-ink",
  paper2: "bg-paper-2 text-maroon-ink",
};

/* Small decorative thumbnail for compact archive links. */
export function SpotlightThumb({
  visual,
  className = "",
}: {
  visual: StoryVisual;
  className?: string;
}) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-[12px] ${className}`}>
      {visual.kind === "type" ? (
        <span
          className={`flex size-full items-center justify-center px-1 text-center text-[11px] font-black leading-none tracking-[-0.03em] ${toneThumb[visual.tone]}`}
        >
          {visual.display}
        </span>
      ) : (
        <Image src={visual.src} alt="" fill sizes="96px" className="object-cover" />
      )}
    </span>
  );
}
