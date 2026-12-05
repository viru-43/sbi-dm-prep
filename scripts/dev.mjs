// npm run dev: starts the API server (restarts on change) and the Vite dev server together.
// Both run through this Node binary directly, so nothing depends on .cmd shims or a POSIX shell.
// Ctrl+C stops both; if either stops on its own, the other is stopped too.
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function viteBin() {
  try {
    const require = createRequire(join(root, "app", "web", "package.json"));
    return join(dirname(require.resolve("vite/package.json")), "bin", "vite.js");
  } catch {
    return join(root, "node_modules", "vite", "bin", "vite.js");
  }
}

const processes = [
  { name: "api", color: 36, cwd: join(root, "app", "server"), args: ["--watch", "src/main.ts"] },
  { name: "web", color: 35, cwd: join(root, "app", "web"), args: [viteBin()] },
];

for (const p of processes) {
  if (p.name === "web" && !existsSync(p.args[0])) {
    console.error(`Vite is not installed (${p.args[0]}). Run npm install at the repo root first.`);
    process.exit(1);
  }
}

const useColor = process.stdout.isTTY;
const prefix = (p) => (useColor ? `\x1b[${p.color}m[${p.name}]\x1b[0m ` : `[${p.name}] `);
let stopping = false;

function stopTree(child) {
  if (child.exitCode !== null || child.signalCode !== null || child.pid === undefined) return;
  if (process.platform === "win32") {
    // node --watch runs the server in a child process: end the whole tree.
    spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  } else {
    child.kill("SIGTERM");
  }
}

function stopAll(code) {
  if (stopping) return;
  stopping = true;
  for (const p of processes) if (p.child) stopTree(p.child);
  process.exitCode = code;
}

for (const p of processes) {
  const child = spawn(process.execPath, p.args, {
    cwd: p.cwd,
    env: { ...process.env, FORCE_COLOR: useColor ? "1" : "0" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  p.child = child;
  for (const stream of [child.stdout, child.stderr]) {
    createInterface({ input: stream }).on("line", (line) => {
      (stream === child.stderr ? process.stderr : process.stdout).write(`${prefix(p)}${line}\n`);
    });
  }
  child.on("exit", (code, signal) => {
    if (!stopping) {
      console.error(`${prefix(p)}stopped (${signal ?? `exit code ${code}`}); stopping the other process.`);
      stopAll(code ?? 1);
    }
  });
}

console.log("Starting the study app. Open the [web] URL in your browser (http://127.0.0.1:5173 unless that port is busy). Ctrl+C stops both.");

process.on("SIGINT", () => stopAll(0));
process.on("SIGTERM", () => stopAll(0));
process.on("exit", () => {
  for (const p of processes) if (p.child) stopTree(p.child);
});
