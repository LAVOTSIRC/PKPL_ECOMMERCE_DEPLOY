import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
const services = [
  {
    name: "BACKEND",
    color: "\x1b[36m", // cyan
    cwd: path.join(rootDir, "backend"),
    args: ["run", "dev"],
  },
  {
    name: "FRONTEND",
    color: "\x1b[33m", // yellow
    cwd: path.join(rootDir, "satwa-rental-client"),
    args: ["run", "dev"],
  },
];

const RESET = "\x1b[0m";
const children = [];
let shuttingDown = false;

function prefixPipe(stream, label, color, target) {
  let buffer = "";
  stream.on("data", (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (line.trim() !== "") {
        target.write(`${color}[${label}]${RESET} ${line}\n`);
      }
    }
  });
  stream.on("end", () => {
    if (buffer.trim() !== "") {
      target.write(`${color}[${label}]${RESET} ${buffer}\n`);
    }
  });
}

function killProcessTree(child) {
  if (!child || child.killed || !child.pid) return;
  if (process.platform === "win32") {
    spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  } else {
    child.kill("SIGTERM");
  }
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log("\nMenghentikan Backend & Frontend...");
  for (const child of children) {
    killProcessTree(child);
  }
  setTimeout(() => process.exit(exitCode), 300);
}

console.log("==================================================");
console.log(" Menjalankan SatwaRentall (Backend + Frontend)");
console.log(" Backend  : http://localhost:5000");
console.log(" Frontend : http://localhost:5173");
console.log(" Tekan Ctrl+C untuk menghentikan keduanya.");
console.log("==================================================\n");

for (const svc of services) {
  const child = spawn(npmCmd, svc.args, {
    cwd: svc.cwd,
    shell: process.platform === "win32",
    stdio: ["ignore", "pipe", "pipe"],
  });

  prefixPipe(child.stdout, svc.name, svc.color, process.stdout);
  prefixPipe(child.stderr, svc.name, svc.color, process.stderr);

  child.on("exit", (code) => {
    if (!shuttingDown && code && code !== 0) {
      console.error(`\x1b[31m[${svc.name}] berhenti dengan kode ${code}${RESET}`);
      shutdown(code);
    }
  });

  children.push(child);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));
