import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// POST /api/sync → obsidian sync (on/off)
router.post("/", async (req, res) => {
  try {
    const args = buildCliArgs({ action: req.body.action, vault: req.body.vault });
    const result = await runObsidian("sync", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/sync/status → obsidian sync:status
router.get("/status", async (req, res) => {
  try {
    const result = await runObsidian("sync:status");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/sync/history → obsidian sync:history
router.get("/history", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path, limit: req.query.limit });
    const result = await runObsidian("sync:history", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/sync/read → obsidian sync:read
router.get("/read", async (req, res) => {
  try {
    const args = buildCliArgs({
      file: req.query.file,
      path: req.query.path,
      timestamp: req.query.timestamp,
      vault: req.query.vault
    });
    const result = await runObsidian("sync:read", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/sync/restore → obsidian sync:restore
router.post("/restore", async (req, res) => {
  try {
    const args = buildCliArgs({
      file: req.body.file,
      path: req.body.path,
      timestamp: req.body.timestamp,
      vault: req.body.vault
    });
    const result = await runObsidian("sync:restore", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/sync/open → obsidian sync:open
router.get("/open", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path });
    const result = await runObsidian("sync:open", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/sync/deleted → obsidian sync:deleted
router.get("/deleted", async (req, res) => {
  try {
    const result = await runObsidian("sync:deleted");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;