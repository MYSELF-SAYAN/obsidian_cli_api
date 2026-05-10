import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/aliases → obsidian aliases
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path, total: req.query.total, verbose: req.query.verbose, active: req.query.active, vault: req.query.vault });
    const result = await runObsidian("aliases", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;