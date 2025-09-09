import { callLLM } from "./util";
import dotenv from "dotenv";
dotenv.config();
export async function factualGrounding(prompt: string, brand?: any) {
  const sys = `Extract factual claims from the prompt and brand info. 
  Output JSON {"facts": {"key":"value"}, "notes": [] }`;

  const out = await callLLM(sys, `${prompt}\nBRAND:${JSON.stringify(brand || {})}`, 400);
  try { return JSON.parse(out!); } catch { return { facts: {}, notes: [] }; }
}
