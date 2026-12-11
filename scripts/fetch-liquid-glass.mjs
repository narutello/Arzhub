#!/usr/bin/env node
/**
 * Downloads Liquid Glass UI core files (GlassCard + WebGL engine) from the
 * official repo into src/components/liquid-glass/ — verbatim, MIT.
 *
 * Source: https://github.com/bilalgursen/liquid-glass
 * Docs:   https://liquidglass.onemorethink.dev/docs
 *
 * Usage:  node scripts/fetch-liquid-glass.mjs
 *    or:  npm run liquid-glass
 */

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src/components/liquid-glass");
const BASE =
  "https://raw.githubusercontent.com/bilalgursen/liquid-glass/main/src/components/liquid-glass";

const FILES = [
  "engine.ts",
  "dom-snapshot.ts",
  "glass-layer.tsx",
  "glass-card.tsx",
];

const INDEX = `"use client"

// Liquid Glass UI (MIT) — https://github.com/bilalgursen/liquid-glass
// COPY VERBATIM. Customise only through props and class names.
// Installed by: npm run liquid-glass

export { GlassCard, type GlassCardProps } from "./glass-card"
export {
  GlassLayer,
  GlassStyles,
  setGlassTempo,
  glassTempo,
  type GlassMaterial,
  type GlassOptics,
} from "./glass-layer"
`;

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

async function main() {
  await mkdir(OUT, { recursive: true });
  for (const name of FILES) {
    const url = `${BASE}/${name}`;
    process.stdout.write(`fetch ${name}… `);
    const body = await fetchText(url);
    await writeFile(join(OUT, name), body, "utf8");
    console.log(`${body.length} bytes`);
  }
  await writeFile(join(OUT, "index.ts"), INDEX, "utf8");
  console.log("wrote index.ts");
  console.log("\nLiquid Glass ready at src/components/liquid-glass/");
  console.log("Switch theme to «شیشه‌ای» to use GlassCard on hero cards.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
