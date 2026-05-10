import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// POST /api/devtools → obsidian devtools
router.post("/", async (req, res) => {
  try {
    const result = await runObsidian("devtools");
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/dev/debug → obsidian dev:debug
router.post("/debug", async (req, res) => {
  try {
    const args = buildCliArgs({ action: req.body.action });
    const result = await runObsidian("dev:debug", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/dev/cdp → obsidian dev:cdp
router.post("/cdp", async (req, res) => {
  try {
    const args = buildCliArgs({ method: req.body.method, params: req.body.params });
    const result = await runObsidian("dev:cdp", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/dev/errors → obsidian dev:errors
router.get("/errors", async (req, res) => {
  try {
    const args = buildCliArgs({ vault: req.query.vault });
    const result = await runObsidian("dev:errors", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/dev/errors/clear → obsidian dev:errors clear
router.post("/errors/clear", async (req, res) => {
  try {
    const result = await runObsidian("dev:errors", ["clear"]);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/dev/screenshot → obsidian dev:screenshot
router.get("/screenshot", async (req, res) => {
  try {
    const args = buildCliArgs({ path: req.query.path, vault: req.query.vault });
    const result = await runObsidian("dev:screenshot", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/dev/console → obsidian dev:console
router.get("/console", async (req, res) => {
  try {
    const args = buildCliArgs({ limit: req.query.limit, level: req.query.level, vault: req.query.vault });
    const result = await runObsidian("dev:console", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/dev/console/clear → obsidian dev:console clear
router.post("/console/clear", async (req, res) => {
  try {
    const result = await runObsidian("dev:console", ["clear"]);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/dev/css → obsidian dev:css
router.get("/css", async (req, res) => {
  try {
    const args = buildCliArgs({ selector: req.query.selector, prop: req.query.prop, vault: req.query.vault });
    const result = await runObsidian("dev:css", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/dev/dom → obsidian dev:dom
router.get("/dom", async (req, res) => {
  try {
    const args = buildCliArgs({
      selector: req.query.selector,
      attr: req.query.attr,
      css: req.query.css,
      text: req.query.text,
      inner: req.query.inner,
      all: req.query.all,
      vault: req.query.vault
    });
    const result = await runObsidian("dev:dom", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/dev/mobile → obsidian dev:mobile
router.post("/mobile", async (req, res) => {
  try {
    const args = buildCliArgs({ action: req.body.action, vault: req.body.vault });
    const result = await runObsidian("dev:mobile", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;