import React from 'react';

export const APLogo = ({ showText = true, size = "md", className = "" }) => {
  const logoUrl = "https://i.pinimg.com/736x/fb/8b/80/fb8b8079bb1983172facba0b3b126790.jpg";

  const sizeConfig = {
    sm: { box: "w-9 h-9", text: "text-xs sm:text-sm", subText: "text-[9px]" },
    md: { box: "w-11 h-11", text: "text-sm sm:text-base", subText: "text-[10px]" },
    lg: { box: "w-14 h-14", text: "text-base sm:text-lg", subText: "text-[11px]" },
    xl: { box: "w-18 h-18", text: "text-xl sm:text-2xl", subText: "text-xs" }
  }[size] || { box: "w-11 h-11", text: "text-sm sm:text-base", subText: "text-[10px]" };

  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      {/* Custom Logo Image Container */}
      <div className={`relative ${sizeConfig.box} rounded-2xl bg-slate-950 border border-slate-700/80 p-0.5 shadow-xl shadow-cyan-500/20 transition-all duration-300 group-hover:scale-105 group-hover:border-cyan-400 shrink-0 flex items-center justify-center overflow-hidden`}>
        <img
          src={logoUrl}
          alt="AP-WEBDEVELOPMENT & SOLUTIONS Logo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-[14px]"
        />
        {/* Corner Neon Status Indicator */}
        <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full animate-ping opacity-75" />
        <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full" />
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="text-left">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`font-black tracking-tight text-white font-sans ${sizeConfig.text} leading-tight`}>
              <span className="text-cyan-400 font-extrabold">AP</span>
              <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent font-black">
                -WEBDEVELOPMENT
              </span>
              <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-400 bg-clip-text text-transparent font-extrabold ml-1">
                & SOLUTIONS
              </span>
            </span>
          </div>
          <p className={`${sizeConfig.subText} text-slate-400 font-semibold tracking-wide mt-0.5 flex items-center gap-1.5`}>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block"></span>
            <span>React • Node.js • Express • Firebase • MS SQL</span>
          </p>
        </div>
      )}
    </div>
  );
};
