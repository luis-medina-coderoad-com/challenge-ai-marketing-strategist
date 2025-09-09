import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { v4 as uuidv4 } from "uuid";

import { parsePromptAndExtract } from "./orchestrator/parse";
import { factualGrounding } from "./orchestrator/grounding";
import { generateCoreText } from "./orchestrator/coreText";
import { generateCaptionsAndLibrary } from "./orchestrator/captions";
import { generateVisualConcept } from "./orchestrator/visual";
import { makeReasoningTrace } from "./orchestrator/reasoning";

dotenv.config();

const app = express();
app.use(bodyParser.json());

const port = process.env.PORT || 3000;

app.post("/generate-brief", async (req, res) => {
  try {
    const { prompt, brand, constraints } = req.body;
    const id = uuidv4();

    const parseRes = await parsePromptAndExtract(prompt, brand);
    const grounding = await factualGrounding(prompt, brand);
    const core = await generateCoreText(parseRes.intent || prompt, grounding.facts, brand, constraints);
    const captionsLib = await generateCaptionsAndLibrary(core.core_text || core);
    const visual = await generateVisualConcept(core.core_text || core, brand);
    const reasoning = makeReasoningTrace([
      { step: "parse", rationale: JSON.stringify(parseRes) },
      { step: "grounding", rationale: JSON.stringify(grounding) },
      { step: "generation", rationale: "Generated core text, captions, and visual concept" }
    ]);

    const brief = {
      id,
      core_text: core.core_text || core,
      high_engagement_captions: captionsLib.captions || [],
      post_library: captionsLib.post_library || [],
      visual_concept: visual,
      grounding,
      reasoning_trace: reasoning,
      metadata: { created_at: new Date().toISOString() }
    };

    return res.json(brief);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error", details: String(err) });
  }
});

app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
