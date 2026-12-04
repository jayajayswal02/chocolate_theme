"use client";

import React from "react";

interface ChocolateDripDividerProps {
  topColor?: string;
  dripColor?: string;
  highlightColor?: string;
  flip?: boolean;
  className?: string;
}

export function ChocolateDripDivider({
  topColor = "#2B160F",
  dripColor = "#40251B",
  highlightColor = "#C58A4A",
  flip = false,
  className = "",
}: ChocolateDripDividerProps) {
  const uid = React.useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full overflow-hidden leading-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 130"
        preserveAspectRatio="none"
        className="block h-16 w-full sm:h-24 md:h-28"
      >
        <defs>
          <linearGradient id={`dripGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={topColor} />
            <stop offset="65%" stopColor={dripColor} />
            <stop offset="100%" stopColor={dripColor} />
          </linearGradient>
        </defs>

        {/* Main molten chocolate wave & drips */}
        <path
          d="M0,0 L1440,0 L1440,36
             C1395,36 1380,96 1352,96
             C1324,96 1318,44 1272,44
             C1224,44 1216,112 1184,112
             C1152,112 1142,40 1094,40
             C1048,40 1036,84 1008,84
             C980,84 974,34 920,34
             C866,34 854,118 820,118
             C786,118 778,42 720,42
             C664,42 652,92 622,92
             C592,92 586,36 534,36
             C480,36 472,115 440,115
             C408,115 398,42 346,42
             C294,42 284,86 254,86
             C224,86 218,34 166,34
             C114,34 102,102 70,102
             C38,102 28,42 0,42 Z"
          fill={`url(#dripGrad-${uid})`}
        />

        {/* Glossy caramel-gold specular rim */}
        <path
          d="M66,94 Q70,98 75,94 M250,79 Q254,83 259,79 M435,107 Q440,111 445,107 M618,85 Q622,89 627,85 M815,109 Q820,114 825,109 M1004,77 Q1008,81 1013,77 M1179,104 Q1184,108 1189,104 M1347,89 Q1352,93 1357,89"
          stroke={highlightColor}
          strokeOpacity="0.6"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        {/* Animated hanging micro-droplets */}
        <circle cx="440" cy="117" r="4" fill="#6F3E27" className="animate-drip-pulse" />
        <circle cx="820" cy="120" r="4.5" fill="#6F3E27" className="animate-drip-pulse" />
        <circle cx="1184" cy="114" r="4" fill="#6F3E27" className="animate-drip-pulse" />
      </svg>
    </div>
  );
}
