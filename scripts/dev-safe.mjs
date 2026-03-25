import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
const host = process.env.HOST ?? "127.0.0.1";
const candidatePorts = [3010, 3011, 3012, 3007, 3008, 3009, 4000, 4001];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function clearNextBuildArtifacts() {
  const nextDir = path.join(root, ".next");

  if (!fs.existsSync(nextDir)) return;

  fs.rmSync(nextDir, { recursive: true, force: true });
  console.log("Cleared stale .next artifacts before starting dev.");
}

function isPortFree(port) {
  return new Promise((resolve) => {
    const server = net.createServer();

    server.once("error", () => resolve(false));
    server.once("listening", () => {
      server.close(() => resolve(true));
    });

    server.listen(port, host);
  });
}

async function startDev(port) {
  console.log(`Attempting dev server on port ${port}...`);

  const child = spawn(
    process.execPath,
    [nextBin, "dev", "--hostname", host, "--port", String(port)],
    {
      cwd: root,
      env: {
        ...process.env,
        NEXT_TELEMETRY_DISABLED: "1",
      },
      stdio: "inherit",
    },
  );

  let listening = false;

  for (let attempt = 0; attempt < 24; attempt += 1) {
    await delay(500);
    if (!(await isPortFree(port))) {
      listening = true;
      break;
    }
  }

  if (!listening) {
    try {
      child.kill("SIGTERM");
    } catch {
      // Continue to the next candidate port.
    }

    return false;
  }

  console.log(`Dev server is listening on ${host}:${port}.`);

  await new Promise((resolve) => {
    child.on("exit", () => resolve(null));
  });

  return true;
}

clearNextBuildArtifacts();

for (const port of candidatePorts) {
  if (!(await isPortFree(port))) {
    continue;
  }

  const started = await startDev(port);

  if (started) {
    process.exit(0);
  }
}

console.error("No free dev port could be started.");
process.exit(1);
