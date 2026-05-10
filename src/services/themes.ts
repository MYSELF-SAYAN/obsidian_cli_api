import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/themes → obsidian themes
router.get("/", async (req, res) => {
  try {
    const result = await runObsidian("themes");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/theme → obsidian theme
router.get("/current", async (req, res) => {
  try {
    const result = await runObsidian("theme");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/theme/:id → obsidian theme (specific theme)
router.get("/:id", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id });
    const result = await runObsidian("theme", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/theme/set → obsidian theme:set
router.post("/set", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.body.id, vault: req.body.vault });
    const result = await runObsidian("theme:set", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/theme/install → obsidian theme:install
router.post("/install", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.body.id, enable: req.body.enable, vault: req.body.vault });
    const result = await runObsidian("theme:install", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/theme/:id → obsidian theme:uninstall
router.delete("/:id", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id });
    const result = await runObsidian("theme:uninstall", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/snippets → obsidian snippets
router.get("/snippets", async (req, res) => {
  try {
    const result = await runObsidian("snippets");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/snippets/enabled → obsidian snippets:enabled
router.get("/snippets/enabled", async (req, res) => {
  try {
    const result = await runObsidian("snippets:enabled");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/snippets/:id/enable → obsidian snippet:enable
router.post("/snippets/:id/enable", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id });
    const result = await runObsidian("snippet:enable", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/snippets/:id/disable → obsidian snippet:disable
router.post("/snippets/:id/disable", async (req, res) => {
  try {
    const args = buildCliArgs({ id: req.params.id });
    const result = await runObsidian("snippet:disable", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;