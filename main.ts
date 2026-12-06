// News-image entrypoint for make.fun news-image-20261206.
// Self-contained: reads entry.png from this file's own directory, validates
// it is a real PNG, and copies it byte-for-byte to $MAKEFUN_OUTPUT_DIR.
// No network, no external files, no renderer calls.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const png = readFileSync(src);

// PNG signature: 89 50 4E 47 0D 0A 1A 0A
const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (png.length < 33 || !png.subarray(0, 8).equals(sig)) {
  throw new Error("entry.png is not a valid PNG file");
}

// First chunk must be IHDR; width and height are big-endian uint32 stored
// right after the 8-byte chunk length and 4-byte chunk type fields.
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (png.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk");
}
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024x1024, got ${width}x${height}`);
}
if (png.length > 1048576) {
  throw new Error(`entry.png must be at most 1 MiB, got ${png.length} bytes`);
}

// A whole PNG ends with the 12-byte IEND chunk.
const iend = png.subarray(png.length - 12);
if (iend.readUInt32BE(0) !== 0 || iend.toString("ascii", 4, 8) !== "IEND") {
  throw new Error("entry.png is truncated: missing IEND chunk");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
console.log(`wrote entry.png (${png.length} bytes, ${width}x${height})`);
