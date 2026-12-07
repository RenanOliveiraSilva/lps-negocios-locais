"use client";

import React from "react";

const BULB_COLORS = [
  "#E53935", // Christmas Red
  "#F6BF26", // Warm Gold
  "#1E8E5A", // Pine Emerald
  "#FFF3C4", // Warm Fairy White
  "#AB47BC", // Pititicos Signature Purple nod!
];

export function FairyLightsGarland() {
  const bulbs = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    color: BULB_COLORS[i % BULB_COLORS.length],
    delay: `${(i * 0.35) % 2.4}s`,
    duration: `${2.1 + (i % 3) * 0.55}s`,
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden select-none h-4 relative -mb-4"
    >
      <div className="max-w-[1440px] mx-auto flex items-start justify-around px-2">
        {bulbs.map((bulb, idx) => (
          <div key={bulb.id} className="relative flex flex-col items-center">
            {/* Subtle wire arc connecting to next bulb */}
            {idx < bulbs.length - 1 && (
              <svg
                width="90"
                height="10"
                viewBox="0 0 90 10"
                fill="none"
                className="absolute left-1/2 top-0 text-[#234734]/35"
              >
                <path
                  d="M0 1 Q 45 10, 90 1"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  fill="none"
                />
              </svg>
            )}

            {/* Socket */}
            <span className="w-1.5 h-1 rounded-t-[2px] bg-[#234734]" />

            {/* Glowing Bulb */}
            <span
              className="w-2 h-2.5 rounded-full animate-twinkle"
              style={
                {
                  backgroundColor: bulb.color,
                  color: bulb.color,
                  "--twinkle-delay": bulb.delay,
                  "--twinkle-duration": bulb.duration,
                } as React.CSSProperties
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SantaHatBadge({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Red Hat Cone drooping to right */}
      <path
        d="M5 24C7 11 16 4 27 5C33 5.6 35 11 34 15C31 12 25 13 21 17L5 24Z"
        fill="#C62828"
      />
      <path
        d="M7 23C9.5 13 17 7 26.5 7.5"
        stroke="#EF5350"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Fluffy White Pom-Pom */}
      <circle cx="34.5" cy="15.5" r="4.2" fill="#FFFFFF" />
      <circle cx="34.5" cy="15.5" r="4.2" stroke="#E6DCD5" strokeWidth="0.8" />
      {/* Fluffy White Brim */}
      <rect
        x="2"
        y="21"
        width="24"
        height="7"
        rx="3.5"
        transform="rotate(-10 2 21)"
        fill="#FFFFFF"
        stroke="#E6DCD5"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function HangingOrnament({
  className = "",
  color = "#B31E2C",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none animate-swing ${className}`}>
      <svg width="36" height="68" viewBox="0 0 36 68" fill="none">
        {/* Golden String */}
        <line x1="18" y1="0" x2="18" y2="28" stroke="#D49424" strokeWidth="1.4" strokeDasharray="2 2" />
        {/* Cap */}
        <rect x="14" y="27" width="8" height="4" rx="1" fill="#D49424" />
        {/* Bauble Sphere */}
        <circle cx="18" cy="46" r="15" fill={color} />
        {/* Shine & Decorative Gold Band */}
        <path
          d="M4 46C10 42 26 50 32 46"
          stroke="#F6D365"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="13" cy="40" r="3" fill="white" fillOpacity="0.35" />
      </svg>
    </div>
  );
}
