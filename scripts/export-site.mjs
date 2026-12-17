// Builds the site as plain files for shared web hosting. Output: site/
import { spawn, spawnSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

const PORT = "4587";
const PAGES = ["", "privacy/"]; // add each new page here and in public/sitemap.xml
const env = { ...process.env, NITRO_PRESET: "node-server", PORT };

rmSync("site", { recursive: true, force: true });
const build = spawnSync("npm", ["run", "build"], { env, stdio: "inherit" });
if (build.status !== 0) process.exit(1);

const server = spawn("node", [".output/server/index.mjs"], { env, stdio: "ignore" });
try {
  const load = async (path) => {
    const res = await fetch(`http://localhost:${PORT}/${path}`).catch(() => null);
    return res?.ok ? res.text() : null;
  };
  let ready;
  for (let i = 0; i < 40 && !ready; i++) {
    await new Promise((r) => setTimeout(r, 250));
    ready = await load("");
  }
  if (!ready) throw new Error("The built site did not start, so nothing was exported.");
  cpSync(".output/public", "site", { recursive: true });
  for (const path of PAGES) {
    const html = await load(path);
    if (!html) throw new Error(`Page /${path} did not load, so the export is incomplete.`);
    mkdirSync(`site/${path}`, { recursive: true });
    writeFileSync(`site/${path}index.html`, html);
  }
  console.log("Exported to site/");
} finally {
  server.kill();
}
