import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';

const artifactDir = 'C:\\Users\\AFNAN\\.gemini\\antigravity\\brain\\186cfe96-8a85-4220-8e35-159f16d92276';
const chromePath = fs.existsSync('C:\\Users\\AFNAN\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Users\\AFNAN\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();

  // 1. Desktop 1440px
  console.log('Capturing Desktop 1440px Hero...');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  
  // Wait for subtle entrance
  await new Promise(r => setTimeout(r, 600));

  // Capture full viewport hero
  await page.screenshot({ path: path.join(artifactDir, 'redesigned-hero-desktop.png') });

  // 2. Full page desktop
  await page.screenshot({ path: path.join(artifactDir, 'redesigned-full-desktop.png'), fullPage: true });

  // 3. Tablet 768px
  console.log('Capturing Tablet 768px...');
  await page.setViewport({ width: 768, height: 1024, deviceScaleFactor: 2 });
  await page.screenshot({ path: path.join(artifactDir, 'redesigned-hero-tablet.png') });

  // 4. Mobile 375px
  console.log('Capturing Mobile 375px...');
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.screenshot({ path: path.join(artifactDir, 'redesigned-hero-mobile.png') });

  console.log('Hero section capture complete!');
  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

