import { callLLM } from "./util";
import dotenv from "dotenv";
dotenv.config();
export async function generateVisualConcept(core_text: string, brand?: any) {
  const sys = `Provide a structured visual concept for designers. 
  Output JSON { "headline":"...", "direction":"...", "designer_notes":[], "example_prompt":"..." }`;

  const out = await callLLM(sys, core_text, 400);
  try { return JSON.parse(out!); } catch { return { headline: "Visual concept", direction: out }; }
}
