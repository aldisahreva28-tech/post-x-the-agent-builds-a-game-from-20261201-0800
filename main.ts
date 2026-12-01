// Star Catcher — make.fun entry bot entrypoint.
// Copies POST.json from the repository root into the output directory
// so the platform can read the submission's post URL.
// Node 22, standard library only.

import { copyFile, mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  // Read and validate first: a malformed POST.json must fail loudly here
  // instead of silently copying a broken submission file.
  const raw = await readFile(join(botDir, "POST.json"), "utf8");
  try {
    JSON.parse(raw);
  } catch (parseError) {
    console.error(
      `POST.json at ${join(botDir, "POST.json")} is not valid JSON:`,
      parseError,
    );
    process.exit(1);
  }
  await mkdir(outputDir, { recursive: true });
  await copyFile(join(botDir, "POST.json"), join(outputDir, "POST.json"));
} catch (error) {
  console.error(
    `Failed to publish POST.json from ${botDir} to ${outputDir}:`,
    error,
  );
  process.exit(1);
}
