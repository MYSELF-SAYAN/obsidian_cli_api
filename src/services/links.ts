import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/links → obsidian links
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path, vault: req.query.vault });
    const result = await runObsidian("links", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/unresolved → obsidian unresolved
router.get("/unresolved", async (req, res) => {
  try {
    const args = buildCliArgs({ total: req.query.total, counts: req.query.counts, verbose: req.query.verbose, format: req.query.format, vault: req.query.vault });
    const result = await runObsidian("unresolved", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/orphans → obsidian orphans
router.get("/orphans", async (req, res) => {
  try {
    const args = buildCliArgs({ total: req.query.total, all: req.query.all, vault: req.query.vault });
    const result = await runObsidian("orphans", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/deadends → obsidian deadends
router.get("/deadends", async (req, res) => {
  try {
    const args = buildCliArgs({ total: req.query.total, all: req.query.all, vault: req.query.vault });
    const result = await runObsidian("deadends", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;