"use client";

import React from "react";

interface SnowflakeSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  type: "flake" | "dot" | "sparkle";
}

// Deterministic specs so SSR and Client match cleanly without hydration mismatch
const SNOWFLAKES: SnowflakeSpec[] = Array.from({ length: 28 }, (_, i) => {
  const leftVal = ((i * 37 + 11) % 98) + 1;
  const sizeVal = 6 + ((i * 7) % 10);
  const durationVal = 13 + ((i * 5) % 14);
  const delayVal = -((i * 3.7) % 22);
  const driftVal = (i % 2 === 0 ? 1 : -1) * (14 + ((i * 9) % 24));
  const opacityVal = 0.25 + ((i * 13) % 45) / 100;
  const types: SnowflakeSpec["type"][] = ["dot", "flake", "dot", "sparkle", "dot"];

  return {
    id: i,
    left: `${leftVal}%`,
    size: sizeVal,
    duration: `${durationVal}s`,
    delay: `${delayVal.toFixed(1)}s`,
    drift: `${driftVal}px`,
    opacity: opacityVal,
    type: types[i % types.length],
  };
});

export function SnowfallOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake) => (
        <div
          key={flake.id}
          className="absolute -top-6 animate-snowfall"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              "--snow-duration": flake.duration,
              "--snow-delay": flake.delay,
              "--snow-drift": flake.drift,
            } as React.CSSProperties
          }
        >
          {flake.type === "flake" ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#D49424"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="w-full h-full drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"
            >
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
          ) : flake.type === "sparkle" ? (
            <svg
              viewBox="0 0 24 24"
              fill="#E5A93B"
              className="w-full h-full opacity-80"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          ) : (
            <span className="block w-full h-full rounded-full bg-gradient-to-br from-white via-[#FFF5E4] to-[#F3D5A5] shadow-[0_0_6px_rgba(212,148,36,0.35)] border border-amber-200/40" />
          )}
        </div>
      ))}
    </div>
  );
}
