import { DivinationResult } from "@/lib/meihua/engine";
import HexagramDisplay from "./HexagramDisplay";
import Y2KTooltip from "./Y2KTooltip";

type Props = {
  result: DivinationResult;
};

export default function ResultStage({ result }: Props) {
  const { original, mutual, transformed, analysis } = result;

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <HexagramDisplay 
          data={original} 
          title="PRIMARY" 
          movingLine={original.movingLine} 
          highlight={true} 
        />
        <HexagramDisplay 
          data={mutual} 
          title="MUTUAL" 
        />
        <HexagramDisplay 
          data={transformed} 
          title="TRANSFORMED" 
        />
      </div>

      <div className="relative border border-[#00ffff] box-neon-pink bg-black/90">
        {/* Effects Layer - Clipped */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ff00ff] to-transparent animate-scan"></div>
        </div>

        {/* Content Layer - Visible Overflow for Tooltips */}
        <div className="relative p-6 z-10">
          <h2 className="text-2xl text-[#00ffff] mb-4 border-b border-[#003300] pb-2">
            &gt; ANALYSIS_OUTPUT
          </h2>

          <div className="space-y-4 font-mono text-lg leading-relaxed">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-[#39ff14]">
                <span className="text-gray-500 mr-2">
                  <Y2KTooltip content="【體 Ti】The Subject (Self). Represents you or the main party in the situation.">
                    <span className="cursor-help border-b border-dotted border-gray-500 hover:text-[#39ff14] hover:border-[#39ff14] transition-colors">[Ti]</span>
                  </Y2KTooltip>
                </span>
                {analysis.ti} ({analysis.tiElement})
              </div>
              <div className="text-[#ff00ff]">
                <span className="text-gray-500 mr-2">
                  <Y2KTooltip content="【用 Yong】The Object (Environment). Represents the external factors, the other party, or the matter itself.">
                    <span className="cursor-help border-b border-dotted border-gray-500 hover:text-[#ff00ff] hover:border-[#ff00ff] transition-colors">[Yong]</span>
                  </Y2KTooltip>
                </span>
                {analysis.yong} ({analysis.yongElement})
              </div>
            </div>

            <div className="mt-4 p-4 border border-[#39ff14] bg-[#001100]">
              <p className="text-sm text-gray-400 mb-1">RELATIONSHIP_STATUS:</p>
              <p className="text-xl md:text-3xl text-white glitch-text">
                {analysis.relation}
              </p>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
