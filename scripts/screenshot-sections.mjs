import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const [, , baseUrl = "http://localhost:4173", ...ids] = process.argv;
const sections = ids.length ? ids : ["about", "projects", "resume"];
const outDir = path.resolve(".playwright/sections");
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(baseUrl, { waitUntil: "networkidle" });

for (const id of sections) {
  const el = page.locator(`#${id}`);
  await el.waitFor({ state: "attached" });

  const height = await el.evaluate((node) => node.getBoundingClientRect().height);
  for (let offset = 0; offset < height; offset += 600) {
    await el.evaluate((node, y) => {
      window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY + y);
    }, offset);
    await page.waitForTimeout(250);
  }
  await page.waitForTimeout(800);

  const file = path.join(outDir, `${id}.png`);
  await el.screenshot({ path: file });
  console.log(file);
}

await browser.close();
