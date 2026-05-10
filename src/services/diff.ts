import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/diff → obsidian diff
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({
      file: req.query.file,
      path: req.query.path,
      from: req.query.from,
      to: req.query.to,
      format: req.query.format
    });
    const result = await runObsidian("diff", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/diff/compare → obsidian diff (compare specific versions)
router.get("/compare", async (req, res) => {
  try {
    const args = buildCliArgs({
      file: req.query.file,
      path: req.query.path,
      from: req.query.from,
      to: req.query.to,
      format: req.query.format
    });
    const result = await runObsidian("diff", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;