// News-image entry for 28 November 2026 (Node 22, standard library only).
//
// The entry image lives beside this file as entry.png. This program copies it
// byte for byte to the output directory, so both grader runs produce identical
// bytes. It also checks the gate limits locally (at most 1 MiB, at most
// 1024x1024 pixels) and reports any breach on stderr before exiting.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { closeSync, fstatSync, openSync, readSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1048576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const source = fileURLToPath(new URL('./entry.png', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// The copy is byte for byte, so a second run writes the same bytes again;
// the gate's two runs therefore always agree.
console.log(`copied entry.png -> ${target}`);

const problems = checkPicture(source);
if (problems.length > 0) {
  for (const line of problems) console.error(line);
  process.exit(1);
}

// Reads the PNG header and size, and reports every gate limit the file breaks.
function checkPicture(path: string): string[] {
  const fd = openSync(path, 'r');
  let bytes: number;
  let head: Buffer;
  try {
    bytes = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(bytes, 4 * 1024 * 1024));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const issues: string[] = [];
  if (bytes > MAX_BYTES) {
    issues.push(`entry.png is ${bytes.toLocaleString('en-US')} bytes, over the ${MAX_BYTES.toLocaleString('en-US')} byte cap`);
  }
  const size = pngSize(head);
  if (size === null) {
    issues.push('entry.png is not a PNG file');
  } else if (size.width > MAX_WIDTH || size.height > MAX_HEIGHT) {
    issues.push(`entry.png is ${size.width}x${size.height} pixels, over the ${MAX_WIDTH}x${MAX_HEIGHT} cap`);
  }
  return issues;
}

// Width and height from a PNG's IHDR chunk, or null when the bytes are not a PNG.
function pngSize(b: Uint8Array): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24) return null;
  for (let i = 0; i < signature.length; i += 1) {
    if (b[i] !== signature[i]) return null;
  }
  if (String.fromCharCode(...b.subarray(12, 16)) !== 'IHDR') return null;
  const u32 = (at: number): number =>
    ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  return { width: u32(16), height: u32(20) };
}
