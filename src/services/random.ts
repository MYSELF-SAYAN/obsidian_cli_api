import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// POST /api/random → obsidian random (optional folder, newtab)
router.post("/", async (req, res) => {
  try {
    const args = buildCliArgs({ folder: req.body.folder, newtab: req.body.newtab, vault: req.body.vault });
    const result = await runObsidian("random", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/random/read → obsidian random:read (optional folder)
router.get("/read", async (req, res) => {
  try {
    const args = buildCliArgs({ folder: req.query.folder });
    const result = await runObsidian("random:read", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
