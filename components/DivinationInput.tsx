"use client";

import { useState } from "react";
import { calculateByNumbers, calculateByTime, DivinationResult } from "@/lib/meihua/engine";

type Props = {
  onCalculate: (result: DivinationResult) => void;
};

export default function DivinationInput({ onCalculate }: Props) {
  const [mode, setMode] = useState<"time" | "numbers">("time");
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    let result: DivinationResult;
    
    if (mode === "time") {
      result = calculateByTime(new Date());
    } else {
      if (!num1 || !num2) {
        setError("請輸入數字 (Please enter numbers)");
        return;
      }

      const n1 = parseFloat(num1);
      const n2 = parseFloat(num2);
      const n3 = num3 ? parseFloat(num3) : undefined;

      // Validation
      if (!Number.isInteger(n1) || n1 <= 0) {
        setError(`NUM_01 必須是正整數 (Must be a positive integer). Received: ${num1}`);
        return;
      }
      if (!Number.isInteger(n2) || n2 <= 0) {
        setError(`NUM_02 必須是正整數 (Must be a positive integer). Received: ${num2}`);
        return;
      }
      if (n3 !== undefined && (!Number.isInteger(n3) || n3 <= 0)) {
        setError(`動爻必須是正整數 (Must be a positive integer). Received: ${num3}`);
        return;
      }

      result = calculateByNumbers(n1, n2, n3);
    }
    
    onCalculate(result);
  };

  return (
    <div className="w-full border-2 border-[#ff00ff] box-neon-pink p-6 bg-black/80 backdrop-blur-sm">
      <div className="flex gap-4 mb-6 border-b border-[#ff00ff]/30 pb-4">
        <button
          onClick={() => { setMode("time"); setError(null); }}
          className={`px-4 py-2 text-xl font-bold transition-all ${
            mode === "time"
              ? "bg-[#ff00ff] text-black shadow-[0_0_10px_#ff00ff]"
              : "text-[#ff00ff] hover:bg-[#ff00ff]/20"
          }`}
        >
          [ MODE: TIME ]
        </button>
        <button
          onClick={() => { setMode("numbers"); setError(null); }}
          className={`px-4 py-2 text-xl font-bold transition-all ${
            mode === "numbers"
              ? "bg-[#00ffff] text-black shadow-[0_0_10px_#00ffff]"
              : "text-[#00ffff] hover:bg-[#00ffff]/20"
          }`}
        >
          [ MODE: NUMBERS ]
        </button>
      </div>

      <form onSubmit={handleCalculate} className="flex flex-col gap-6">
        <div className="h-auto p-2">
          {mode === "time" ? (
            <p className="text-[#39ff14] animate-pulse">
              &gt; SYNCING WITH TEMPORAL STREAM... 
              <span className="block text-xs mt-1 text-[#00ffff]">CURRENT_TIMESTAMP: {new Date().toLocaleTimeString()}</span>
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              <p className="text-[#00ffff]">
                &gt; ENTER_NUMERIC_SEQUENCE:
              </p>
              <p className="text-xs text-[#00ffff]/70">
                RANGE: 1 - {Number.MAX_SAFE_INTEGER.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        {mode === "numbers" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            <div className="flex flex-col gap-1">
              <input
                type="number"
                placeholder="NUM_01"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
                className="bg-black border border-[#00ffff] p-4 text-2xl text-[#00ffff] focus:outline-none focus:shadow-[0_0_15px_#00ffff] placeholder-[#004444]"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <input
                type="number"
                placeholder="NUM_02"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
                className="bg-black border border-[#00ffff] p-4 text-2xl text-[#00ffff] focus:outline-none focus:shadow-[0_0_15px_#00ffff] placeholder-[#004444]"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <input
                type="number"
                placeholder="動爻 (OPTIONAL)"
                value={num3}
                onChange={(e) => setNum3(e.target.value)}
                className="bg-black border border-[#00ffff] p-4 text-2xl text-[#00ffff] focus:outline-none focus:shadow-[0_0_15px_#00ffff] placeholder-[#004444]"
              />
            </div>
          </div>
        )}

        {error && (
          <div className="border border-red-500 bg-red-900/20 p-3 text-red-400 text-sm font-bold shadow-[0_0_10px_rgba(255,0,0,0.3)] animate-pulse">
            [ERROR]: {error}
          </div>
        )}

        <button
          type="submit"
          className="mt-4 w-full bg-[#39ff14] text-black font-bold text-3xl py-4 hover:bg-white hover:shadow-[0_0_20px_#ffffff] transition-all transform hover:-translate-y-1 active:translate-y-0"
        >
          {mode === "time" ? ">> INITIATE_SCAN" : ">> PROCESS_DATA"}
        </button>
      </form>
    </div>
  );
}
