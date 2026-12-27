import { readFileSync } from "node:fs";
const raw = readFileSync(0, "utf8").trim().split("\n").filter(Boolean);
const schema = new Map<string, Set<string>>();
for (const line of raw) {
  for (const [k, v] of Object.entries(JSON.parse(line))) {
    if (!schema.has(k)) schema.set(k, new Set());
    schema.get(k)!.add(typeof v);
  }
}
console.log("--- a/schema\n+++ b/schema");
for (const k of [...schema.keys()].sort()) console.log(`+${k}: ${[...schema.get(k)!].sort().join("|")}`);