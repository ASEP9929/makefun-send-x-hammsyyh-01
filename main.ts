// main.ts — entry program for u-hamsyh-send-x-to-hammsyyh-257cec1c
// Copies POST.json from this repository to /output/entry.txt.
// That is all it has to do: the house reads the X post itself.
// Before copying, it checks POST.json parses as JSON and names a url
// string, so a malformed entry file fails loudly instead of silently.
// After writing, it reads the output back and refuses to continue
// unless it matches the source byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const source = new URL("./POST.json", import.meta.url);
const target = "/output/entry.txt";

const text = readFileSync(source, "utf8");
const data: unknown = JSON.parse(text);
if (typeof data !== "object" || data === null || typeof (data as { url?: unknown }).url !== "string") {
  throw new Error("POST.json must be a JSON object with a string url field");
}

mkdirSync("/output", { recursive: true });
writeFileSync(target, text);

const written = readFileSync(target, "utf8");
if (written !== text) {
  throw new Error(`${target} does not match POST.json after writing`);
}
console.log(`copied POST.json (${text.length} bytes) to ${target}, verified byte-identical`);
