// Packages ./out into ./dist-static for hosts that reserve "_"-prefixed paths:
// renames _next -> assets, rewrites references, and drops Next's internal underscore files.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const shouldBuild = args.includes("--build");
const positionalArgs = args.filter((a) => a !== "--build");

if (shouldBuild) {
  execFileSync(
    process.execPath,
    [path.join("node_modules", "next", "dist", "bin", "next"), "build"],
    {
      stdio: "inherit",
      env: { ...process.env, NEXT_PUBLIC_FLAT: "1" },
    }
  );
}

const src = "out", dst = positionalArgs[0] || "dist-static";
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
fs.renameSync(path.join(dst, "_next"), path.join(dst, "assets"));

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p) : [p];
});
for (const entry of walk(dst)) {
  let f = entry;
  const rel = path.relative(dst, f);
  const segs = rel.split(path.sep);
  const base = path.basename(f);
  const underscored = segs.some((seg) => seg.startsWith("_"));
  if (underscored || base.startsWith("_")) { fs.rmSync(f); continue; }
  if (/\.(html|txt)$/.test(f) && segs.length > 1) {
    const flatFile = path.join(dst, segs.join("--"));
    fs.renameSync(f, flatFile);
    f = flatFile;
  }
  if (/\.(html|js|css|txt)$/.test(f)) {
    const s = fs.readFileSync(f, "utf8");
    let t = s.replaceAll("/_next/", "/assets/").replaceAll("_next/static", "assets/static");
    // root-absolute icon links (Next writes /icon.png) -> relative
    if (f.endsWith(".html")) t = t.replace(/"\/(?=(apple-)?icon\.png)/g, '"./');
    if (t !== s) fs.writeFileSync(f, t);
  }
}
// remove now-empty dirs
const prune = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) if (e.isDirectory()) prune(path.join(d, e.name)); if (!fs.readdirSync(d).length) fs.rmdirSync(d); };
prune(dst);
console.log(walk(dst).length + " files in " + dst);
