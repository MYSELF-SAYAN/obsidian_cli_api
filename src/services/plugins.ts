import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/plugins → obsidian plugins
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ versions: req.query.versions, filter: req.query.filter });
    const result = await runObsidian("plugins", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/plugins/enabled → obsidian plugins:enabled
router.get("/enabled", async (req, res) => {
  try {
    const result = await runObsidian("plugins:enabled");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/plugin/:id → obsidian plugin
router.get("/:id", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id });
    const result = await runObsidian("plugin", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/plugin/:id/enable → obsidian plugin:enable
router.post("/:id/enable", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id, filter: req.body.filter, vault: req.body.vault });
    const result = await runObsidian("plugin:enable", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/plugin/:id/disable → obsidian plugin:disable
router.post("/:id/disable", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id, filter: req.body.filter, vault: req.body.vault });
    const result = await runObsidian("plugin:disable", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/plugin/:id/install → obsidian plugin:install (optional enable)
router.post("/:id/install", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id, enable: req.body.enable, vault: req.body.vault });
    const result = await runObsidian("plugin:install", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/plugin/:id → obsidian plugin:uninstall
router.delete("/:id", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id });
    const result = await runObsidian("plugin:uninstall", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/plugin/:id/reload → obsidian plugin:reload
router.post("/:id/reload", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id });
    const result = await runObsidian("plugin:reload", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
