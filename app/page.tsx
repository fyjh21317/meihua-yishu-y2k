"use client";

import { useState } from "react";
import Y2KContainer from "@/components/Y2KContainer";
import DivinationInput from "@/components/DivinationInput";
import ResultStage from "@/components/ResultStage";
import { DivinationResult } from "@/lib/meihua/engine";

export default function Home() {
  const [result, setResult] = useState<DivinationResult | null>(null);

  return (
    <Y2KContainer>
      <DivinationInput onCalculate={setResult} />
      
      {result && <ResultStage result={result} />}
      
      {!result && (
        <div className="text-center text-[#003300] font-vt323 mt-12 animate-pulse">
          AWAITING_INPUT...
          <br/>
          READY_TO_INTERFACE...
        </div>
      )}
    </Y2KContainer>
  );
}
