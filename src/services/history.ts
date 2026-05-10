import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/history → obsidian history
router.get("/", async (req, res) => {
  try {
    const result = await runObsidian("history");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/history/file/:name → obsidian history (specific file)
router.get("/file/:name", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.params.name, vault: req.query.vault });
    const result = await runObsidian("history", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/history/read → obsidian history:read
router.get("/read", async (req, res) => {
  try {
    const args = buildCliArgs({
      file: req.query.file,
      path: req.query.path,
      timestamp: req.query.timestamp,
      vault: req.query.vault
    });
    const result = await runObsidian("history:read", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/history/restore → obsidian history:restore
router.post("/restore", async (req, res) => {
  try {
    const args = buildCliArgs({
      file: req.body.file,
      path: req.body.path,
      timestamp: req.body.timestamp,
      vault: req.body.vault
    });
    const result = await runObsidian("history:restore", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/history/open → obsidian history:open
router.get("/open", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path });
    const result = await runObsidian("history:open", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/diff → obsidian diff
router.get("/diff", async (req, res) => {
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