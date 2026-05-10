import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /version → obsidian version
router.get("/version", async (req, res) => {
  try {
    const result = await runObsidian("version");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /wordcount → obsidian wordcount
router.get("/wordcount", async (req, res) => {
  try {
    const args = buildCliArgs({
      file: req.query.file,
      path: req.query.path,
      words: req.query.words,
      characters: req.query.characters,
      vault: req.query.vault
    });
    const result = await runObsidian("wordcount", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /reload → obsidian reload
router.post("/reload", async (req, res) => {
  try {
    const result = await runObsidian("reload");
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /restart → obsidian restart
router.post("/restart", async (req, res) => {
  try {
    const result = await runObsidian("restart");
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /web → obsidian web
router.post("/web", async (req, res) => {
  try {
    const args = buildCliArgs({ url: req.body.url, newtab: req.body.newtab });
    const result = await runObsidian("web", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;