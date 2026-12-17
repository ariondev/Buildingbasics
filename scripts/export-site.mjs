// Builds the site as plain files for shared web hosting. Output: site/
import { spawn, spawnSync } from "node:child_process";
import { cpSync, rmSync, writeFileSync } from "node:fs";

const PORT = "4587";
const env = { ...process.env, NITRO_PRESET: "node-server", PORT };

rmSync("site", { recursive: true, force: true });
const build = spawnSync("npm", ["run", "build"], { env, stdio: "inherit" });
if (build.status !== 0) process.exit(1);

const server = spawn("node", [".output/server/index.mjs"], { env, stdio: "ignore" });
try {
  let html;
  for (let i = 0; i < 40 && !html; i++) {
    await new Promise((r) => setTimeout(r, 250));
    const res = await fetch(`http://localhost:${PORT}/`).catch(() => null);
    if (res?.ok) html = await res.text();
  }
  if (!html) throw new Error("The built site did not start, so nothing was exported.");
  cpSync(".output/public", "site", { recursive: true });
  writeFileSync("site/index.html", html);
  console.log("Exported to site/");
} finally {
  server.kill();
}
