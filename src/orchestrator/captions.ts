import { callLLM } from "./util";
import dotenv from "dotenv";
dotenv.config();
export async function generateCaptionsAndLibrary(core_text: string, brand?: any) {
  const sys = `From this core text, create:
  1) 5 short captions (CTA + hashtags).
  2) 4 foundational posts: [{type, title, copy, asset}].
  Output JSON { "captions": [...], "post_library": [...] }`;

  const out = await callLLM(sys, core_text, 600);
  try { return JSON.parse(out!); } catch { return { captions: [], post_library: [] }; }
}
