// Boost X daily entry, 2026-12-15 round.
// The posts themselves are the entry; this program simply hands the
// POSTS.json list to the output directory, byte for byte, every run.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`POSTS.json not found at ${source}`);
  process.exit(1);
}

// A quick sanity check so a malformed list fails loudly here instead of
// silently at grading time: one to four post addresses, nothing else.
const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : undefined;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must hold a posts list of 1 to 4 addresses.");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
console.log("POSTS.json copied to output.");
