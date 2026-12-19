"use client";

export default function HeroBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#041609]"
      aria-hidden="true"
    >
      {/* Top-left emerald gradient glow */}
      <div
        className="absolute -left-32 -top-32 h-[540px] w-[640px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(5, 175, 43, 0.36) 0%, rgba(34, 197, 94, 0.14) 45%, transparent 75%)",
        }}
      />

      {/* Micro-slats repeating louver pattern */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, rgba(4,22,9,0.85) 1px, rgba(6,34,14,0.6) 14px, rgba(0,0,0,0.45) 16px)",
        }}
      />

      {/* Subtle animated emerald light sweep behind slats */}
      <div className="animate-orb-1 motion-reduce:animate-none absolute -left-1/4 top-0 h-[520px] w-[720px] rounded-full bg-[#05af2b]/22 blur-[120px]" />
      <div className="animate-orb-2 motion-reduce:animate-none absolute -right-1/4 bottom-0 h-[440px] w-[620px] rounded-full bg-[#22c55e]/16 blur-[120px]" />

      {/* Radial vignette for WCAG AA text contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(4,22,9,0.18)_0%,rgba(4,22,9,0.78)_100%)]" />
    </div>
  );
}
