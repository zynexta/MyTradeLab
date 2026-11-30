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

  // Desktop 1440px
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    const el = document.querySelector('#products .grid.grid-cols-2.lg\\:grid-cols-4');
    el?.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1200));

  const statsContainer = await page.$('#products .grid.grid-cols-2.lg\\:grid-cols-4');
  if (statsContainer) {
    await statsContainer.screenshot({ path: path.join(artifactDir, 'stats-4-containers-desktop.png') });
  }

  // Mobile 375px
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    const el = document.querySelector('#products .grid.grid-cols-2.lg\\:grid-cols-4');
    el?.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1200));

  const statsMobile = await page.$('#products .grid.grid-cols-2.lg\\:grid-cols-4');
  if (statsMobile) {
    await statsMobile.screenshot({ path: path.join(artifactDir, 'stats-4-containers-mobile.png') });
  }

  await browser.close();
  console.log('Stats capture complete!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

