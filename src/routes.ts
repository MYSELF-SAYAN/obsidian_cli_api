import { Router } from "express";
import { runObsidian } from "./runner";
import { parseObsidianOutput } from "./utils/parse";
import { buildCliArgs } from "./utils/cli";

// Service routers
import vaultRouter from "./services/vault";
import fileRouter from "./services/file";
import dailyRouter from "./services/daily";
import randomRouter from "./services/random";
import searchRouter from "./services/search";
import tagsRouter from "./services/tags";
import tasksRouter from "./services/tasks";
import backlinksRouter from "./services/backlinks";
import linksRouter from "./services/links";
import outlineRouter from "./services/outline";
import propertiesRouter from "./services/properties";
import aliasesRouter from "./services/aliases";
import templatesRouter from "./services/templates";
import pluginsRouter from "./services/plugins";
import themesRouter from "./services/themes";
import snippetsRouter from "./services/snippets";
import publishRouter from "./services/publish";
import syncRouter from "./services/sync";
import historyRouter from "./services/history";
import workspaceRouter from "./services/workspace";
import diffRouter from "./services/diff";
import devRouter from "./services/dev";
import miscRouter from "./services/misc";
// Additional routers can be added here (themes, publish, sync, history, diff, workspace, dev, misc)

const router = Router();

// Core help routes (kept here for quick access)
router.get("/help", async (req, res) => {
  try {
    const result = await runObsidian("help");
    const parsed = parseObsidianOutput(result);
    res.json({ success: true, data: parsed });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get("/commands", async (req, res) => {
  try {
    const result = await runObsidian("commands");
    const parsed = parseObsidianOutput(result);
    res.json({ success: true, data: parsed });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Mount service routers under their own namespaces
router.use("/vault", vaultRouter);
router.use("/file", fileRouter);
// Mount files router for /api/files (list all files)
router.use("/files", fileRouter);
router.use("/daily", dailyRouter);
router.use("/random", randomRouter);
router.use("/search", searchRouter);
router.use("/tags", tagsRouter);
router.use("/tasks", tasksRouter);
router.use("/backlinks", backlinksRouter);
router.use("/links", linksRouter);
router.use("/unresolved", linksRouter);
router.use("/orphans", linksRouter);
router.use("/deadends", linksRouter);
router.use("/outline", outlineRouter);
router.use("/properties", propertiesRouter);
router.use("/property", propertiesRouter);
router.use("/aliases", aliasesRouter);
router.use("/templates", templatesRouter);
// Mount template read route at /api/template/read
router.use("/template", templatesRouter);
router.use("/plugins", pluginsRouter);
router.use("/themes", themesRouter);
router.use("/snippets", snippetsRouter);
router.use("/publish", publishRouter);
router.use("/sync", syncRouter);
router.use("/history", historyRouter);
router.use("/workspace", workspaceRouter);
router.use("/tabs", workspaceRouter);
router.use("/recents", workspaceRouter);
router.use("/diff", diffRouter);
router.use("/dev", devRouter);
// Mount devtools route at root level
router.get("/devtools", async (req, res) => {
  try {
    const result = await runObsidian("devtools");
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});
router.use("/misc", miscRouter);
// Mount version route at root level
router.get("/version", async (req, res) => {
  try {
    const result = await runObsidian("version");
    res.json({ success: true, data: parseObsidianOutput(result) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});
// Mount wordcount route at root level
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
// Mount reload at root
router.post("/reload", async (req, res) => {
  try {
    const result = await runObsidian("reload");
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});
// Mount restart at root
router.post("/restart", async (req, res) => {
  try {
    const result = await runObsidian("restart");
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});
// Mount web at root
router.post("/web", async (req, res) => {
  try {
    const args = buildCliArgs({ url: req.body.url, newtab: req.body.newtab });
    const result = await runObsidian("web", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});
// Mount eval at root
router.post("/eval", async (req, res) => {
  try {
    const args = buildCliArgs({ code: req.body.code, vault: req.body.vault });
    const result = await runObsidian("eval", args);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
