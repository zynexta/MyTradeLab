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
  console.log('Capturing Desktop 1440px Get Started (How It Works)...');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/#how-it-works', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  const sectionDesktop = await page.$('#how-it-works');
  if (sectionDesktop) {
    await sectionDesktop.screenshot({ path: path.join(artifactDir, 'how-it-works-desktop.png') });
  }

  // 2. Tablet 768px
  console.log('Capturing Tablet 768px Get Started...');
  await page.setViewport({ width: 768, height: 1024, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/#how-it-works', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  const sectionTablet = await page.$('#how-it-works');
  if (sectionTablet) {
    await sectionTablet.screenshot({ path: path.join(artifactDir, 'how-it-works-tablet.png') });
  }

  // 3. Mobile 375px
  console.log('Capturing Mobile 375px Get Started...');
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/#how-it-works', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  const sectionMobile = await page.$('#how-it-works');
  if (sectionMobile) {
    await sectionMobile.screenshot({ path: path.join(artifactDir, 'how-it-works-mobile.png') });
  }

  console.log('Get Started section capture complete!');
  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

