import { defineConfig } from "vite";
import yaml from "@rollup/plugin-yaml";
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function git(cmd: string, fallback: string): string {
  try {
    return execSync(`git ${cmd}`, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return fallback;
  }
}

/** Hash of every file under stimuli/, so each row records which content it was built from. */
function hashDir(dir: string): string {
  const h = createHash("sha256");
  const walk = (d: string) => {
    for (const name of readdirSync(d).sort()) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else h.update(p).update(readFileSync(p));
    }
  };
  walk(dir);
  return h.digest("hex").slice(0, 12);
}

const commit = git("rev-parse --short=12 HEAD", "nogit");
const dirty = git("status --porcelain", "") !== "";

export default defineConfig({
  base: "./", // static folder works offline / under JATOS
  plugins: [yaml()],
  define: {
    __BUILD_VERSION__: JSON.stringify(commit + (dirty ? "-dirty" : "")),
    __BUILD_DIRTY__: JSON.stringify(dirty),
    __STIMULI_VERSION__: JSON.stringify(hashDir("stimuli")),
  },
  test: {
    include: ["tests/**/*.test.ts"],
  },
});
