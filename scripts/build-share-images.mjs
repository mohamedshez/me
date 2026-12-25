// Redraws the link-preview card and favicon.ico. Run by hand after a brand change: node scripts/build-share-images.mjs
import fs from "node:fs/promises";
import { chromium } from "@playwright/test";

const font = async (family, file) => `@font-face{font-family:${family};src:url(data:font/woff2;base64,${(await fs.readFile(`node_modules/@fontsource/${file}`)).toString("base64")})}`;
const fonts = await font("sans", "space-grotesk/files/space-grotesk-latin-400-normal.woff2") + await font("mono", "ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2");
const icon = await fs.readFile("src/app/icon.svg", "utf8");
const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE ? { executablePath: process.env.CHROMIUM_EXECUTABLE } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>${fonts}
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:72px 80px;color:#fff;background:linear-gradient(#ffffff12 1px,transparent 1px) 0 0/40px 40px,linear-gradient(90deg,#ffffff12 1px,transparent 1px) 0 0/40px 40px,#14336c;font-family:sans;display:flex;flex-direction:column;justify-content:space-between}
.top,.foot{font:26px mono;color:#a0bfff;display:flex;justify-content:space-between}h1{font-size:112px;line-height:1;letter-spacing:-.04em;font-weight:400;margin:0 0 28px}p{font-size:42px;margin:0;color:#e4edff}.foot{border-top:2px solid #a0bfff;padding-top:28px}</style>
<div class="top"><span>PORTFOLIO</span><span>www.shez.app</span></div><div><h1>Mohamed Shez</h1><p>Senior Full-Stack Engineer</p></div><div class="foot"><span>Applications, public projects, and the engineering behind them.</span></div>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/images/share-card.png" });

const sizes = [16, 32, 48];
const images = [];
for (const size of sizes) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${icon}`);
  images.push(await page.screenshot({ omitBackground: true }));
}
await browser.close();
// ICO: a 6-byte header, one 16-byte entry per image, then the PNG files.
const header = Buffer.alloc(6 + 16 * images.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach((image, index) => {
  const at = 6 + 16 * index;
  header.writeUInt8(sizes[index], at);
  header.writeUInt8(sizes[index], at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(image.length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += image.length;
});
await fs.writeFile("src/app/favicon.ico", Buffer.concat([header, ...images]));
