// Next 16's static export writes route-segment prefetch files as nested folders
// (news/__next.news/__PAGE__.txt), but the client requests them flat
// (news/__next.news.__PAGE__.txt). A static host can't map one to the other, so every
// prefetch 404s and links fall back to full page loads. Copy each file to its flat name.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

let copied = 0;
for (const file of walk(OUT)) {
  const parts = relative(OUT, file).split(sep);
  const at = parts.findIndex((p, i) => p.startsWith("__next.") && i < parts.length - 1);
  if (at < 0) continue;
  const flat = join(OUT, ...parts.slice(0, at), parts.slice(at).join("."));
  copyFileSync(file, flat);
  copied++;
}
console.log(`flatten-segments: ${copied} prefetch files`);
