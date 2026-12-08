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
  await page.evaluate((sectionId) => {
    const el = document.querySelector(`#${sectionId}`);
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80);
  }, id);
  await page.waitForTimeout(2000);
  const file = path.join(outDir, `${id}.png`);
  await page.screenshot({ path: file });
  console.log(file);
}

await browser.close();
