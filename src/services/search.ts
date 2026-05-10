import { Router } from "express";
import { runObsidian } from "../runner";
import { parseObsidianOutput } from "../utils/parse";
import { buildCliArgs } from "../utils/cli";

const router = Router();

// GET /api/search → obsidian search (query, path, limit, case)
router.get("/", async (req, res) => {
  try {
    const args = buildCliArgs({ query: req.query.query, path: req.query.path, limit: req.query.limit, case: req.query.case });
    const result = await runObsidian("search", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/search/context → obsidian search:context
router.get("/context", async (req, res) => {
  try {
    const args = buildCliArgs({ query: req.query.query, path: req.query.path, limit: req.query.limit, case: req.query.case });
    const result = await runObsidian("search:context", args);
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/search/open → obsidian search:open (query)
router.post("/open", async (req, res) => {
  try {
    const args = buildCliArgs({ query: req.body.query, vault: req.body.vault });
    const result = await runObsidian("search:open", args);
    res.json({ success: true, data: parseObsidianOutput(result) }); // UI side effect, no parsing
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
