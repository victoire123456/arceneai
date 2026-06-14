import React from "react";

interface ArceneLogoProps {
  className?: string;
  size?: number; // width and height in px
  glow?: boolean;
}

export const ArceneLogo: React.FC<ArceneLogoProps> = ({
  className = "",
  size = 48,
  glow = true,
}) => {
  return (
    <div
      id="arcene-brand-logo"
      className={`relative inline-flex items-center justify-center transition-all ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Soft Glow Ambient Aura for dark mode luxury atmosphere */}
      {glow && (
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/30 to-indigo-600/30 rounded-full blur-xl scale-125 dark:opacity-100 opacity-20 transition-opacity pointer-events-none" />
      )}

      {/* Main Vector SVG Artwork combining Letter A, Infinity Symbol, Neural Networks, and Energy Flow */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 filter drop-shadow-[0_2px_10px_rgba(147,51,234,0.15)]"
      >
        <defs>
          {/* Glowing Gradient mapping energy flows */}
          <linearGradient id="arcene-mesh-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" /> {/* purple-400 */}
            <stop offset="50%" stopColor="#6366f1" /> {/* indigo-500 */}
            <stop offset="100%" stopColor="#06b6d4" /> {/* cyan-500 */}
          </linearGradient>

          <linearGradient id="arcene-neural-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4f46e5" /> {/* indigo-600 */}
            <stop offset="100%" stopColor="#d946ef" /> {/* fuchsia-500 */}
          </linearGradient>

          <filter id="glow-effect" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer Neural Mesh Networking Grid Lines (Subtle connectivity accents) */}
        <g stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.25" className="text-purple-400/30 dark:text-purple-400/20">
          <line x1="25" y1="75" x2="50" y2="20" strokeDasharray="2,2" />
          <line x1="75" y1="75" x2="50" y2="20" strokeDasharray="2,2" />
          <line x1="25" y1="75" x2="75" y2="75" strokeDasharray="2,2" />
          <line x1="50" y1="20" x2="50" y2="53" />
          <line x1="18" y1="50" x2="82" y2="50" strokeDasharray="3,3" />
        </g>

        {/* Core Letter A structure - Minimalist, Futuristic pillar */}
        <path
          d="M22 80 L46 22 C48 18, 52 18, 54 22 L78 80"
          stroke="url(#arcene-neural-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Dynamic Infinity Symbol nestled perfectly in the crossbar of A, representing energy flow */}
        <path
          d="M 33,54 C 27,54 21,46 27,40 C 33,34 40,46 50,46 C 60,46 67,34 73,40 C 79,46 73,54 67,54 C 57,54 50,42 50,42 C 50,42 43,54 33,54 Z"
          stroke="url(#arcene-mesh-grad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow-effect)"
        />

        {/* Neural network nodes mapped at dynamic structural intersections */}
        {/* Node 1: Apex of A (Deep intelligence crown) */}
        <circle cx="50" cy="20" r="4.5" fill="#f5f3ff" stroke="#a855f7" strokeWidth="2.5" />
        {/* Node 2: Center node matching infinity split */}
        <circle cx="50" cy="44" r="3.5" fill="#ec4899" />
        {/* Node 3 & 4: Outer infinity curves endpoints or anchors */}
        <circle cx="26" cy="43" r="3" fill="#6366f1" />
        <circle cx="74" cy="43" r="3" fill="#06b6d4" />
        {/* Node 5 & 6: Foundations of A pillars */}
        <circle cx="22" cy="80" r="4" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
        <circle cx="78" cy="80" r="4" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />

        {/* Energy flow orbiting circles (representing automated micro agents circulating through the portal) */}
        <circle cx="41" cy="46" r="1.5" fill="#ffffff" className="animate-pulse" />
        <circle cx="59" cy="42" r="1.5" fill="#ffffff" className="animate-pulse" />
      </svg>
    </div>
  );
};
