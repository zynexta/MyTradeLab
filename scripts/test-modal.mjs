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
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  // Open White-label modal
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent.includes('Enquire about white-label'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 600));

  // Type into fields properly using Puppeteer page.type
  const inputs = await page.$$('input');
  await inputs[0].type('Vikram Mehta');
  await inputs[1].type('Apex Securities Ltd.');
  await inputs[2].type('invalid-email'); // invalid email
  await inputs[3].type('+91 98765 43210');
  
  const textarea = await page.$('textarea');
  await textarea.type('We want to launch a branded crypto & equities signals platform for our active brokerage clients.');

  // Click submit to check invalid email error
  await page.evaluate(() => {
    const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Send enquiry'));
    if (submitBtn) submitBtn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(artifactDir, 'modal-invalid-email.png') });

  // Clear email and type valid email
  await inputs[2].click({ clickCount: 3 });
  await inputs[2].press('Backspace');
  await inputs[2].type('vikram@apexsecurities.com');

  // Submit valid form
  await page.evaluate(() => {
    const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Send enquiry'));
    if (submitBtn) submitBtn.click();
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(artifactDir, 'modal-success.png') });

  console.log('Tested modal typing, validation, and success!');
  await browser.close();
}

run().catch(console.error);

