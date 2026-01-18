import { BAGUA, HEXAGRAM_NAMES, SHICHEN_MAP } from "./constants";

export type HexagramData = {
  number: number;
  name: string;
  upper: { number: number; info: typeof BAGUA[number] };
  lower: { number: number; info: typeof BAGUA[number] };
  binary: string;
};

export type DivinationResult = {
  inputMethod: "time" | "numbers";
  calculationValues: Record<string, any>;
  original: HexagramData & { movingLine: number };
  mutual: HexagramData;
  transformed: HexagramData;
  analysis: {
    ti: string; // "上卦" | "下卦"
    yong: string; // "上卦" | "下卦"
    tiElement: string;
    yongElement: string;
    relation: string; // e.g. "用生體（大吉）"
  };
};

function getHexagramData(upper: number, lower: number): HexagramData {
  const key = `${upper},${lower}`;
  const [num, name] = HEXAGRAM_NAMES[key] || [0, "未知卦"];
  const upperInfo = BAGUA[upper];
  const lowerInfo = BAGUA[lower];
  
  return {
    number: num,
    name,
    upper: { number: upper, info: upperInfo },
    lower: { number: lower, info: lowerInfo },
    binary: upperInfo.binary + lowerInfo.binary,
  };
}

function getMutualHexagram(originalBinary: string): HexagramData {
  // Original binary: [Top ... Bottom] => index 0..5
  // Python logic:
  // binary index: 0=Top(6), 1=5, 2=4, 3=3, 4=2, 5=Bottom(1)
  // Mutual Upper: 5,4,3 (indices 1,2,3) -> Python code said 1:4 which is 1,2,3
  // Mutual Lower: 4,3,2 (indices 2,3,4) -> Python code said 2:5 which is 2,3,4
  
  const upperBin = originalBinary.slice(1, 4);
  const lowerBin = originalBinary.slice(2, 5);
  
  const findGuaByBinary = (bin: string) => {
    return Number(Object.keys(BAGUA).find(k => BAGUA[Number(k)].binary === bin) || 0);
  };
  
  return getHexagramData(findGuaByBinary(upperBin), findGuaByBinary(lowerBin));
}

function analyzeWuXing(ti: string, yong: string): string {
  const sheng = { "木": "火", "火": "土", "土": "金", "金": "水", "水": "木" };
  const ke = { "木": "土", "土": "水", "水": "火", "火": "金", "金": "木" };
  
  if (ti === yong) return "比和（吉）";
  if (sheng[yong as keyof typeof sheng] === ti) return "用生體（大吉）";
  if (sheng[ti as keyof typeof sheng] === yong) return "體生用（耗洩）";
  if (ke[ti as keyof typeof ke] === yong) return "體克用（吉）";
  if (ke[yong as keyof typeof ke] === ti) return "用克體（凶）";
  return "未知關係";
}

export function calculateByTime(date: Date = new Date()): DivinationResult {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  
  // Year sum (sum of digits) - Traditional way is cyclic stems but Python code uses digit sum? 
  // Wait, standard Meihua uses Stem/Branch numbers for year.
  // The python code used: `sum(int(d) for d in str(year))` which is a streamlined version or specific variation.
  // I will follow the Python implementation as requested to "port logic".
  
  const yearSum = Array.from(String(year)).reduce((acc, c) => acc + Number(c), 0);
  const { num: shichenNum, name: shichenName } = SHICHEN_MAP[hour];
  
  const upperSum = yearSum + month + day;
  const lowerSum = upperSum + shichenNum;
  
  // Modulo 8 logic (0 -> 8)
  const upperGua = upperSum % 8 === 0 ? 8 : upperSum % 8;
  const lowerGua = lowerSum % 8 === 0 ? 8 : lowerSum % 8;
  const movingLine = lowerSum % 6 === 0 ? 6 : lowerSum % 6;
  
  return constructResult({
    upperGua, lowerGua, movingLine,
    method: "time",
    calcValues: { year, month, day, hour, shichen: shichenName, yearSum, upperSum, lowerSum }
  });
}

export function calculateByNumbers(n1: number, n2: number, n3?: number): DivinationResult {
  const upperGua = n1 % 8 === 0 ? 8 : n1 % 8;
  const lowerGua = n2 % 8 === 0 ? 8 : n2 % 8;
  
  let movingLine;
  if (n3 !== undefined) {
    movingLine = n3 % 6 === 0 ? 6 : n3 % 6;
  } else {
    const sum = n1 + n2;
    movingLine = sum % 6 === 0 ? 6 : sum % 6;
  }
  
  return constructResult({
    upperGua, lowerGua, movingLine,
    method: "numbers",
    calcValues: { n1, n2, n3: n3 ?? (n1 + n2) }
  });
}

function constructResult(params: {
  upperGua: number;
  lowerGua: number;
  movingLine: number;
  method: "time" | "numbers";
  calcValues: any;
}): DivinationResult {
  const { upperGua, lowerGua, movingLine, method, calcValues } = params;
  
  const original = getHexagramData(upperGua, lowerGua);
  const mutual = getMutualHexagram(original.binary);
  
  // Transformed Hexagram
  // Flip the bit at movingLine. movingLine 1 is bottom (index 5), 6 is top (index 0)
  // Python: index = 6 - yao_position
  const index = 6 - movingLine;
  const binaryArr = original.binary.split("");
  binaryArr[index] = binaryArr[index] === "1" ? "0" : "1";
  const transformedBinary = binaryArr.join("");
  
  const findGuaByBinary = (bin: string) => Number(Object.keys(BAGUA).find(k => BAGUA[Number(k)].binary === bin) || 0);
  const transUpper = findGuaByBinary(transformedBinary.slice(0, 3));
  const transLower = findGuaByBinary(transformedBinary.slice(3, 6));
  const transformed = getHexagramData(transUpper, transLower);
  
  // Ti/Yong
  // If moving line > 3 (top trigram), then Lower is Ti, Upper is Yong
  let tiGua, yongGua, tiPos, yongPos;
  if (movingLine > 3) {
    tiGua = original.lower;
    yongGua = original.upper;
    tiPos = "下卦";
    yongPos = "上卦";
  } else {
    tiGua = original.upper;
    yongGua = original.lower;
    tiPos = "上卦";
    yongPos = "下卦";
  }
  
  const tiElement = tiGua.info.element;
  const yongElement = yongGua.info.element;
  const relation = analyzeWuXing(tiElement, yongElement);
  
  return {
    inputMethod: method,
    calculationValues: calcValues,
    original: { ...original, movingLine },
    mutual,
    transformed,
    analysis: {
      ti: tiPos,
      yong: yongPos,
      tiElement,
      yongElement,
      relation
    }
  };
}
