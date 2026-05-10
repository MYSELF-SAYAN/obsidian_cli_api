import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// POST /api/daily → obsidian daily (optional paneType)
router.post("/", async (req, res) => {
  try {
    const args = buildCliArgs({ paneType: req.body.paneType, vault: req.body.vault });
    const result = await runObsidian("daily", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/daily/path → obsidian daily:path
router.get("/path", async (req, res) => {
  try {
    const result = await runObsidian("daily:path");
    res.json({ success: true, data: result.trim() });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/daily/read → obsidian daily:read
router.get("/read", async (req, res) => {
  try {
    const result = await runObsidian("daily:read");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/daily/append → obsidian daily:append
router.post("/append", async (req, res) => {
  try {
    const args = buildCliArgs({ content: req.body.content, paneType: req.body.paneType, inline: req.body.inline, open: req.body.open, vault: req.body.vault });
    const result = await runObsidian("daily:append", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/daily/prepend → obsidian daily:prepend
router.post("/prepend", async (req, res) => {
  try {
    const args = buildCliArgs({ content: req.body.content, paneType: req.body.paneType, inline: req.body.inline, open: req.body.open, vault: req.body.vault });
    const result = await runObsidian("daily:prepend", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
