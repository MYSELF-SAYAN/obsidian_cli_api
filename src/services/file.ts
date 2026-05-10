import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/file → obsidian file (info about active file)
router.get("/", async (req, res) => {
  try {
    const result = await runObsidian("file");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/file/info?file=...&path=... → obsidian file with parameters
router.get("/info", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path });
    const result = await runObsidian("file", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/files → obsidian files (list)
router.get("/list", async (req, res) => {
  try {
    const args = buildCliArgs({ folder: req.query.folder, ext: req.query.ext, vault: req.query.vault });
    const result = await runObsidian("files", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/file/read → obsidian read
router.get("/read", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.query.file, path: req.query.path, vault: req.query.vault });
    const result = await runObsidian("read", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/file/open → obsidian open
router.post("/open", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.body.file, path: req.body.path, newtab: req.body.newtab, vault: req.body.vault });
    const result = await runObsidian("open", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/file/create → obsidian create
router.post("/create", async (req, res) => {
  try {
    const { name, path, content, template, overwrite, open, newtab } = req.body;
    const args = buildCliArgs({ name, path, content, template, overwrite, open, newtab, vault: req.body.vault });
    const result = await runObsidian("create", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/file/append → obsidian append
router.post("/append", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.body.file, path: req.body.path, content: req.body.content, inline: req.body.inline, vault: req.body.vault });
    const result = await runObsidian("append", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/file/prepend → obsidian prepend
router.post("/prepend", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.body.file, path: req.body.path, content: req.body.content, inline: req.body.inline, vault: req.body.vault });
    const result = await runObsidian("prepend", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/file/move → obsidian move
router.post("/move", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.body.file, path: req.body.path, to: req.body.to, vault: req.body.vault });
    const result = await runObsidian("move", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/file/rename → obsidian rename
router.post("/rename", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.body.file, path: req.body.path, name: req.body.name, vault: req.body.vault });
    const result = await runObsidian("rename", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/file → obsidian delete
router.delete("/", async (req, res) => {
  try {
    const args = buildCliArgs({ file: req.body.file, path: req.body.path, permanent: req.body.permanent, vault: req.body.vault });
    const result = await runObsidian("delete", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
