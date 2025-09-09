import { callLLM } from "./util";
import dotenv from "dotenv";
dotenv.config();
export async function parsePromptAndExtract(prompt: string, brand?: any) {
  const sys = `You are a precise prompt parser. Output JSON:
  {
    "intent": "...",
    "deliverables": ["core_text", "visual_concept", "post_library", "captions"],
    "must_include": ["..."],
    "assumptions": []
  }`;

  const out = await callLLM(sys, prompt, 300);
  try { return JSON.parse(out!); } catch {
    return { intent: prompt, deliverables: ["core_text"], must_include: [], assumptions: [] };
  }
}
