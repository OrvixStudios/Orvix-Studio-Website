import { appendFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const logPath = path.join(root, ".cursor", "debug-c6410c.log");

function log(hypothesisId, message, data) {
  // #region agent log
  mkdirSync(path.dirname(logPath), { recursive: true });
  appendFileSync(
    logPath,
    JSON.stringify({
      sessionId: "c6410c",
      runId: "root-build",
      hypothesisId,
      location: "scripts/root-build.mjs",
      message,
      data,
      timestamp: Date.now(),
    }) + "\n"
  );
  // #endregion
}

log("A", "root build invoked", {
  cwd: root,
  frontendPackage: path.join(root, "frontend", "package.json"),
});

function run(args) {
  const result = spawnSync("npm", args, {
    cwd: root,
    stdio: "inherit",
    shell: true,
  });
  return result.status ?? 1;
}

const installStatus = run(["install", "--include=dev", "--prefix", "frontend"]);
log("A", "frontend install finished", { installStatus });
if (installStatus !== 0) process.exit(installStatus);

const buildStatus = run(["run", "build", "--prefix", "frontend"]);
log("B", "frontend build finished", { buildStatus });
process.exit(buildStatus);
