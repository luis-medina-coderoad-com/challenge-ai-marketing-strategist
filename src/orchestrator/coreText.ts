import { callLLM } from "./util";
import dotenv from "dotenv";
dotenv.config();
export async function generateCoreText(intent: string, facts: any, brand?: any, constraints?: any) {
  const sys = `You are a senior marketing copywriter.
  Output JSON {"core_text":"...","rationale":"..."}.
  Voice: ${brand?.voice || "neutral"}.
  Facts: ${JSON.stringify(facts||{})}`;

  const out = await callLLM(sys, intent, 700);
  try { return JSON.parse(out!); } catch { return { core_text: out, rationale: "" }; }
}
