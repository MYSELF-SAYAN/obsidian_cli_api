import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/snippets → obsidian snippets
router.get("/", async (req, res) => {
  try {
    const result = await runObsidian("snippets");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/snippets/enabled → obsidian snippets:enabled
router.get("/enabled", async (req, res) => {
  try {
    const result = await runObsidian("snippets:enabled");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/snippets/:name/enable → obsidian snippet:enable
router.post("/:name/enable", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.params.name, vault: req.body.vault });
    const result = await runObsidian("snippet:enable", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/snippets/:name/disable → obsidian snippet:disable
router.post("/:name/disable", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.params.name, vault: req.body.vault });
    const result = await runObsidian("snippet:disable", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;