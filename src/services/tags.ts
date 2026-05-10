import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/tags → obsidian tags (sorting, counts, format)
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ sort: req.query.sort, counts: req.query.counts, format: req.query.format });
    const result = await runObsidian("tags", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/tag/:name → obsidian tag (info about a single tag)
router.get("/:name", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.params.name });
    const result = await runObsidian("tag", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
