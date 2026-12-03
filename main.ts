// News image entry for make.fun news-image-20261203 (Node 22, standard library only).
// The entry is the image beside this file: this program copies it byte for byte
// to /output/entry.png, so every run writes exactly the same bytes.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));

// Local guardrail check (the gate on the server decides): the image must be a
// PNG or JPEG of at most 1 MiB and at most 1024 by 1024 pixels. Print a warning
// to stderr when entry.png is past a limit, so a local run shows it first.
const bytes = readFileSync(new URL('./entry.png', import.meta.url));
const isPng = bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
const width = isPng ? bytes.readUInt32BE(16) : 0;
const height = isPng ? bytes.readUInt32BE(20) : 0;
if (!isPng) console.error('entry.png is not a PNG');
if (bytes.length > 1048576) console.error(`entry.png is ${bytes.length} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
