import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync, readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";

const update = process.argv.includes("--update");
const [vn, checkout] = process.argv.slice(2).filter((arg) => arg !== "--update");
if (!vn || !checkout) {
  console.error("usage: node scripts/differential.mjs [--update] <path-to-vn> <path-to-varn-checkout>");
  process.exit(2);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : full.endsWith(".vn") ? [full] : [];
  });

const key = (file) => resolve(file).replace(/\\/g, "/").toLowerCase();

const files = ["std", "examples", "tests"]
  .flatMap((dir) => walk(join(checkout, dir)))
  .filter((file) => !file.includes(join("tests", "planned")))
  .map((file) => resolve(file))
  .sort();

const work = mkdtempSync(join(tmpdir(), "varn-differential-"));
const list = join(work, "files.txt");
writeFileSync(list, files.join("\n"));
const treeSitter = spawnSync("tree-sitter", ["parse", "--quiet", "--paths", list], {
  encoding: "utf8",
  shell: process.platform === "win32",
});
rmSync(work, { recursive: true, force: true });

const treeSitterRejects = new Set();
for (const line of treeSitter.stdout.split("\n")) {
  const [file, rest] = line.split("\tParse:");
  if (rest && /\((ERROR|MISSING)/.test(rest)) treeSitterRejects.add(key(file.trim()));
}

const SYNTAX_ERROR = /error\[VN[12]\d{3}\]/;
const compilerRejects = new Set(
  files.filter((file) => {
    const run = spawnSync(vn, ["inspect", "phases", "-p", "ast", file], { encoding: "utf8" });
    return SYNTAX_ERROR.test(run.stdout + run.stderr);
  }),
);

const onlyTreeSitter = files.filter((f) => treeSitterRejects.has(key(f)) && !compilerRejects.has(f));
const onlyCompiler = files.filter((f) => compilerRejects.has(f) && !treeSitterRejects.has(key(f)));
const EOL = String.fromCharCode(10);
const ALLOW = new URL("differential.allow", import.meta.url);
const rel = (file) => relative(resolve(checkout), file).replace(/\\/g, "/");
const disagreements = [
  ...onlyTreeSitter.map((f) => `tree-sitter-rejects ${rel(f)}`),
  ...onlyCompiler.map((f) => `compiler-rejects ${rel(f)}`),
].sort();

console.log(`files: ${files.length}, agree: ${files.length - disagreements.length}, disagree: ${disagreements.length}`);

if (update) {
  writeFileSync(ALLOW, disagreements.join(EOL) + EOL);
  console.log(`wrote ${disagreements.length} entries to scripts/differential.allow`);
  process.exit(0);
}

const allowed = new Set(
  existsSync(ALLOW) ? readFileSync(ALLOW, "utf8").split(EOL).filter(Boolean) : [],
);
const current = new Set(disagreements);
const fresh = disagreements.filter((entry) => !allowed.has(entry));
const healed = [...allowed].filter((entry) => !current.has(entry));
fresh.forEach((entry) => console.error(`new disagreement: ${entry}`));
healed.forEach((entry) => console.error(`now agrees, remove from the allow list: ${entry}`));
process.exit(fresh.length || healed.length ? 1 : 0);
