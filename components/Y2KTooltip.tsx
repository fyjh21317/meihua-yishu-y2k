import React from "react";

type Props = {
  content: string;
  children: React.ReactNode;
};

export default function Y2KTooltip({ content, children }: Props) {
  return (
    <div className="group relative inline-block">
      {children}
      <div className="invisible group-hover:visible absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 md:w-64 p-2 bg-black border border-[#39ff14] shadow-[0_0_10px_#39ff14] text-xs md:text-sm text-[#39ff14] font-mono leading-tight pointer-events-none transition-opacity opacity-0 group-hover:opacity-100 duration-200">
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black border-r border-b border-[#39ff14] transform rotate-45"></div>
        {content}
      </div>
    </div>
  );
}
