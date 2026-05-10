import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/properties → obsidian properties (list all)
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ counts: req.query.counts, format: req.query.format });
    const result = await runObsidian("properties", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/property/:name → obsidian property:read
router.get("/:name", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.params.name, file: req.query.file, path: req.query.path });
    const result = await runObsidian("property:read", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/property/:name → obsidian property:set
router.post("/:name", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.params.name, value: req.body.value, type: req.body.type, file: req.body.file, path: req.body.path });
    const result = await runObsidian("property:set", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/property/:name → obsidian property:remove
router.delete("/:name", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.params.name, file: req.body.file, path: req.body.path });
    const result = await runObsidian("property:remove", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
