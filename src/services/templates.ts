import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/templates → obsidian templates
router.get("/", async (req, res) => {
  try {
    const result = await runObsidian("templates");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/template/:name → obsidian template:read (optional resolve)
router.get("/:name", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.params.name, resolve: req.query.resolve, title: req.query.title });
    const result = await runObsidian("template:read", args);
    res.json({ success: true, data: result }); // raw template content
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/template/:name/insert → obsidian template:insert
router.post("/:name/insert", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.params.name, vault: req.body.vault });
    const result = await runObsidian("template:insert", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
