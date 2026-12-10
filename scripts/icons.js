// Renders favicon.ico and apple-touch-icon.png from public/icon.svg.

import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile("public/icon.svg");
const PAPER = "#f4eedc";

// The SVG is 32px at sharp's default density of 72. Each icon is drawn at four
// times its size, then scaled down, for smoother edges.
function render(size) {
    return sharp(svg, { density: ((72 * size) / 32) * 4 })
        .resize(size, size)
        .png()
        .toBuffer();
}

// iOS fills transparency with black, so the icon sits on paper with 20px of padding.
await sharp({
    create: { width: 180, height: 180, channels: 4, background: PAPER },
})
    .composite([{ input: await render(140), top: 20, left: 20 }])
    .png()
    .toFile("public/apple-touch-icon.png");

// An ICO file can hold a PNG: a 6-byte header, a 16-byte entry, then the PNG.
const png = await render(32);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // Reserved
header.writeUInt16LE(1, 2); // Type: 1 is an icon
header.writeUInt16LE(1, 4); // Number of images
header.writeUInt8(32, 6); // Width
header.writeUInt8(32, 7); // Height
header.writeUInt8(0, 8); // Number of colours: 0 above 8 bits per pixel
header.writeUInt8(0, 9); // Reserved
header.writeUInt16LE(1, 10); // Colour planes
header.writeUInt16LE(32, 12); // Bits per pixel
header.writeUInt32LE(png.length, 14); // Size of the PNG
header.writeUInt32LE(22, 18); // Where the PNG starts, right after this header
await writeFile("public/favicon.ico", Buffer.concat([header, png]));

console.log("Done.");
