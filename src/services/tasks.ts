import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/tasks → obsidian tasks (filters)
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ status: req.query.status, daily: req.query.daily, total: req.query.total, verbose: req.query.verbose, format: req.query.format });
    const result = await runObsidian("tasks", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/task/:ref → obsidian task
router.get("/:ref", async (req, res) => {
  try {
    const args = buildCliArgs({ ref: req.params.ref });
    const result = await runObsidian("task", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/task/:ref/toggle → obsidian task toggle
router.post("/:ref/toggle", async (req, res) => {
  try {
    const args = buildCliArgs({ ref: req.params.ref, toggle: true });
    const result = await runObsidian("task", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/task/:ref/status → set custom status
router.post("/:ref/status", async (req, res) => {
  try {
    const args = buildCliArgs({ ref: req.params.ref, status: req.body.status });
    const result = await runObsidian("task", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
