import { HexagramData } from "@/lib/meihua/engine";
import Y2KTooltip from "./Y2KTooltip";

type Props = {
  data: HexagramData;
  title: string;
  movingLine?: number; // 1-6, optional
  highlight?: boolean;
};

const TOOLTIP_TEXTS: Record<string, string> = {
  "PRIMARY": "【本卦】The current state. Represents the beginning and the original situation of the matter.",
  "MUTUAL": "【互卦】The process. Represents the intermediate development and internal factors.",
  "TRANSFORMED": "【變卦】The outcome. Represents the final result and future direction after the change."
};

export default function HexagramDisplay({ data, title, movingLine, highlight = false }: Props) {
  const lines = data.binary.split(""); // "111000" -> Top to Bottom

  return (
    <div className={`flex flex-col items-center p-4 border border-[#39ff14] ${highlight ? "box-neon-green bg-[#001100]" : "bg-black/50"}`}>
      <Y2KTooltip content={TOOLTIP_TEXTS[title] || ""}>
        <h3 className="text-xl text-[#39ff14] mb-2 font-bold font-vt323 tracking-wider cursor-help border-b border-dotted border-[#39ff14]">{title}</h3>
      </Y2KTooltip>
      <div className="text-sm text-[#00ffff] mb-4">#{data.number} {data.name}</div>
      
      <div className="flex flex-col gap-1.5 w-full max-w-[120px]">
        {lines.map((bit, index) => {
          // bit '1' = Yang, '0' = Yin
          // index 0 is Top line (Line 6). index 5 is Bottom line (Line 1).
          // Line Number = 6 - index
          const lineNum = 6 - index;
          const isMoving = movingLine === lineNum;
          
          return (
            <div key={index} className={`relative h-4 w-full flex justify-between ${isMoving ? "animate-pulse" : ""}`}>
              {bit === "1" ? (
                // Yang Line: Solid bar
                <div className={`w-full h-full ${isMoving ? "bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]" : "bg-[#39ff14]"}`}></div>
              ) : (
                // Yin Line: Two bars with gap
                <>
                  <div className={`w-[45%] h-full ${isMoving ? "bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]" : "bg-[#39ff14]"}`}></div>
                  <div className={`w-[45%] h-full ${isMoving ? "bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]" : "bg-[#39ff14]"}`}></div>
                </>
              )}
              {isMoving && (
                <div className="absolute -right-6 top-1/2 -translate-y-1/2 text-[#ff00ff] text-xs">
                  ◄
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 text-xs text-center text-gray-400">
        <div>UP: {data.upper.info.name} ({data.upper.info.element})</div>
        <div>LOW: {data.lower.info.name} ({data.lower.info.element})</div>
      </div>
    </div>
  );
}
