import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const slideCount = 15;
const outDir = path.resolve("export", "png");
const baseUrl = process.env.DECK_BASE_URL ?? "http://localhost:5173";

fs.mkdirSync(outDir, { recursive: true });

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
  });

  for (let i = 1; i <= slideCount; i += 1) {
    const num = String(i).padStart(2, "0");
    const url = `${baseUrl}/slide/${i}`;
    await page.goto(url, { waitUntil: "networkidle" });
    await page.screenshot({
      path: path.join(outDir, `slide-${num}.png`),
      fullPage: false,
    });
  }

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
