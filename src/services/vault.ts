import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/vault/info → obsidian vault
router.get("/info", async (req, res) => {
  try {
    const result = await runObsidian("vault");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/vault → obsidian vault info (generic or specific info)
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ vault: req.query.vault, info: req.query.info });
    const result = await runObsidian("vault", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/vaults → obsidian vaults
router.get("/list", async (req, res) => {
  try {
    const args = buildCliArgs({ vault: req.query.vault });
    const result = await runObsidian("vaults", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/vault/open → obsidian vault:open (expects {name})
router.post("/open", async (req, res) => {
  try {
    const args = buildCliArgs({ name: req.body.name, vault: req.body.vault });
    const result = await runObsidian("vault:open", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
