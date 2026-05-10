import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/publish/site → obsidian publish:site
router.get("/site", async (req, res) => {
  try {
    const result = await runObsidian("publish:site");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/publish/files → obsidian publish:list
router.get("/files", async (req, res) => {
  try {
    const result = await runObsidian("publish:list");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/publish/status → obsidian publish:status
router.get("/status", async (req, res) => {
  try {
    const result = await runObsidian("publish:status");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/publish/add → obsidian publish:add
router.post("/add", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.body.file, path: req.body.path, vault: req.body.vault });
    const result = await runObsidian("publish:add", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/publish/remove → obsidian publish:remove
router.delete("/remove", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.body.file, path: req.body.path, vault: req.body.vault });
    const result = await runObsidian("publish:remove", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/publish/open → obsidian publish:open
router.get("/open", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path });
    const result = await runObsidian("publish:open", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;