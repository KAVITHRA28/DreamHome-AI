import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export const DreamHomeLogo: React.FC<LogoProps> = ({
  className = "",
  size = "md",
  showText = true,
}) => {
  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-11 h-11",
    lg: "w-14 h-14",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Modern House with AI-inspired Blueprint / Neural Accent Icon */}
      <div
        className={`${iconSizes[size]} relative rounded-2xl bg-gradient-to-br from-[#2563EB] via-indigo-600 to-[#1e293b] p-0.5 shadow-lg shadow-blue-600/30 flex items-center justify-center overflow-hidden border border-blue-500/30 group`}
      >
        {/* Subtle AI Grid effect inside */}
        <div className="absolute inset-0 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:6px_6px] opacity-25" />

        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-white relative z-10"
        >
          {/* Modern Architectural Roof / Gabled Contour */}
          <path
            d="M5 16.5L18 5L31 16.5"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Main House Walls */}
          <path
            d="M8.5 15V28C8.5 29.1046 9.39543 30 10.5 30H25.5C26.6046 30 27.5 29.1046 27.5 28V15"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.85"
          />
          {/* Modern Architectural Window with Golden Sun / AI glow */}
          <rect
            x="13.5"
            y="17"
            width="9"
            height="9"
            rx="2"
            stroke="#F59E0B"
            strokeWidth="1.8"
          />
          {/* AI Neural Spark at window center */}
          <circle cx="18" cy="21.5" r="2" fill="#F59E0B" />
          <path
            d="M18 19.5V23.5M16 21.5H20"
            stroke="#111318"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>

        {/* Ambient Corner Flare */}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#F59E0B] rounded-full blur-[6px] opacity-70 pointer-events-none" />
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={`font-black text-white tracking-tight ${textSizes[size]}`}>
              DreamHome
            </span>
            <span className="bg-[#2563EB]/25 text-[#60a5fa] border border-[#2563EB]/40 text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              AI
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium tracking-wide">
            Home Construction Plan Designer
          </span>
        </div>
      )}
    </div>
  );
};

