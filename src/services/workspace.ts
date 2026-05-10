import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/workspace → obsidian workspace
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ format: req.query.format, ids: req.query.ids });
    const result = await runObsidian("workspace", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/workspaces → obsidian workspaces
router.get("/list", async (req, res) => {
  try {
    const result = await runObsidian("workspaces");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/workspace/save → obsidian workspace:save
router.post("/save", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.body.name, vault: req.body.vault });
    const result = await runObsidian("workspace:save", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/workspace/load → obsidian workspace:load
router.post("/load", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.body.name, vault: req.body.vault });
    const result = await runObsidian("workspace:load", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/workspace/:name → obsidian workspace:delete
router.delete("/:name", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.params.name });
    const result = await runObsidian("workspace:delete", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/tabs → obsidian tabs
router.get("/tabs", async (req, res) => {
  try {
    const args = buildCliArgs({ ids: req.query.ids });
    const result = await runObsidian("tabs", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/tabs/open → obsidian tab:open
router.post("/tabs/open", async (req, res) => {
  try {
    const args = buildCliArgs({
      file: req.body.file,
      path: req.body.path,
      view: req.body.view,
      group: req.body.group,
      vault: req.body.vault
    });
    const result = await runObsidian("tab:open", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/recents → obsidian recents
router.get("/recents", async (req, res) => {
  try {
    const args = buildCliArgs({ limit: req.query.limit });
    const result = await runObsidian("recents", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;