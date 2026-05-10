import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/backlinks → obsidian backlinks
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path, counts: req.query.counts, format: req.query.format, vault: req.query.vault });
    const result = await runObsidian("backlinks", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/backlinks/outgoing → obsidian links
router.get("/outgoing", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path, vault: req.query.vault });
    const result = await runObsidian("links", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;