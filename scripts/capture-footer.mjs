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

  // Desktop
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    document.querySelector('footer')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 1200));

  const footerDesktop = await page.$('footer');
  if (footerDesktop) {
    await footerDesktop.screenshot({ path: path.join(artifactDir, 'footer-desktop.png') });
  }

  // Mobile
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    document.querySelector('footer')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 1200));

  const footerMobile = await page.$('footer');
  if (footerMobile) {
    await footerMobile.screenshot({ path: path.join(artifactDir, 'footer-mobile.png') });
  }

  await browser.close();
  console.log('Footer capture complete!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

