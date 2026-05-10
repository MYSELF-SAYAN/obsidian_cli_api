import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/outline → obsidian outline (file/path, format)
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path, format: req.query.format });
    const result = await runObsidian("outline", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
