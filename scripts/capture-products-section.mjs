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
  console.log('Capturing Desktop 1440px Products Section...');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/#products', { waitUntil: 'networkidle0' });
  
  await new Promise(r => setTimeout(r, 600));

  const productsSection = await page.$('#products');
  if (productsSection) {
    await productsSection.screenshot({ path: path.join(artifactDir, 'products-section-desktop.png') });
  }

  // 2. Tablet 768px
  console.log('Capturing Tablet 768px Products Section...');
  await page.setViewport({ width: 768, height: 1024, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/#products', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  const productsTablet = await page.$('#products');
  if (productsTablet) {
    await productsTablet.screenshot({ path: path.join(artifactDir, 'products-section-tablet.png') });
  }

  // 3. Mobile 375px
  console.log('Capturing Mobile 375px Products Section...');
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/#products', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  const productsMobile = await page.$('#products');
  if (productsMobile) {
    await productsMobile.screenshot({ path: path.join(artifactDir, 'products-section-mobile.png') });
  }

  console.log('Products section capture complete!');
  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

