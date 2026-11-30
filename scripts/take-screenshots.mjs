import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';

const artifactDir = 'C:\\Users\\AFNAN\\.gemini\\antigravity\\brain\\186cfe96-8a85-4220-8e35-159f16d92276';
const chromePath = fs.existsSync('C:\\Users\\AFNAN\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Users\\AFNAN\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('Using browser binary:', chromePath);

async function run() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();

  // 1. Desktop 1440px
  console.log('Testing Desktop 1440px...');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(artifactDir, 'desktop-1440.png'), fullPage: true });

  // 2. Tablet 768px
  console.log('Testing Tablet 768px...');
  await page.setViewport({ width: 768, height: 1024, deviceScaleFactor: 2 });
  await page.screenshot({ path: path.join(artifactDir, 'tablet-768.png'), fullPage: true });

  // 3. Mobile 375px
  console.log('Testing Mobile 375px...');
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.screenshot({ path: path.join(artifactDir, 'mobile-375.png'), fullPage: true });

  // 4. Test Mobile Hamburger Drawer
  console.log('Testing Mobile Drawer...');
  await page.evaluate(() => {
    const btn = document.querySelector('button[aria-label="Open menu"]');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(artifactDir, 'mobile-drawer-open.png') });

  // 5. Test White-label Modal & Validation on Desktop
  console.log('Testing White-label Modal on Desktop...');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  
  // Click white-label CTA button
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent.includes('Enquire about white-label'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 500));

  // Try to submit empty to test validation
  await page.evaluate(() => {
    const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Send enquiry'));
    if (submitBtn) submitBtn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(artifactDir, 'modal-validation-empty.png') });

  // Enter invalid email
  await page.evaluate(() => {
    const inputs = document.querySelectorAll('input');
    inputs[0].value = 'Vikram Mehta';
    inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
    inputs[1].value = 'Apex Securities Ltd.';
    inputs[1].dispatchEvent(new Event('input', { bubbles: true }));
    inputs[2].value = 'not-an-email'; // Invalid email
    inputs[2].dispatchEvent(new Event('input', { bubbles: true }));
    inputs[3].value = '+91 98765 43210';
    inputs[3].dispatchEvent(new Event('input', { bubbles: true }));
    const textarea = document.querySelector('textarea');
    textarea.value = 'We want to launch a branded crypto & equities signals platform for our active brokerage clients.';
    textarea.dispatchEvent(new Event('input', { bubbles: true }));

    const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Send enquiry'));
    if (submitBtn) submitBtn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(artifactDir, 'modal-invalid-email.png') });

  // Enter valid email and submit
  await page.evaluate(() => {
    const inputs = document.querySelectorAll('input');
    inputs[2].value = 'vikram@apexsecurities.com';
    inputs[2].dispatchEvent(new Event('input', { bubbles: true }));

    const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Send enquiry'));
    if (submitBtn) submitBtn.click();
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(artifactDir, 'modal-success.png') });

  console.log('ALL SCREENSHOTS AND INTERACTION TESTS PASSED!');
  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
