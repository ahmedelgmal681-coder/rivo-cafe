import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

const args = process.argv.slice(2);
const url = args[0] || "http://localhost:3000";
const out = args[1] || "shot.png";
const width = Number(args[2] || 1440);
const height = Number(args[3] || 900);
const full = args[4] === "full";

const exe = await chromium.executablePath();
const browser = await puppeteer.launch({
  args: [...chromium.args, "--disable-gpu", "--no-sandbox", "--font-render-hinting=none"],
  executablePath: exe,
  headless: true,
  defaultViewport: { width, height, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
page.on("console", (m) => console.log("LOG:", m.type(), m.text().slice(0, 200)));
page.on("pageerror", (e) => console.log("ERR:", e.message.slice(0, 300)));
await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
await new Promise((r) => setTimeout(r, 2500));
await page.screenshot({ path: out, fullPage: full });
console.log("shot", out);
await browser.close();
