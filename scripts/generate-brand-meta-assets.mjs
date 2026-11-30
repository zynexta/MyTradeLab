import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';

const projectRoot = process.cwd();
const publicDir = path.join(projectRoot, 'public');
const chromePath = fs.existsSync('C:\\Users\\AFNAN\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Users\\AFNAN\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

function toBase64DataUri(filePath) {
  const buf = fs.readFileSync(filePath);
  return `data:image/png;base64,${buf.toString('base64')}`;
}

async function run() {
  const monogramClean = toBase64DataUri(path.join(publicDir, 'assets', 'mtl-monogram-clean.png'));
  const monogramWhite = toBase64DataUri(path.join(publicDir, 'assets', 'mtl-monogram-white.png'));
  const wordmarkWhite = toBase64DataUri(path.join(publicDir, 'assets', 'mtl-wm-tagline-white.png'));

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();

  // 1. Generate 512x512 Favicon (transparent outer corners, crisp white rounded badge so it pops on dark & light browser tabs)
  await page.setViewport({ width: 512, height: 512, deviceScaleFactor: 1 });
  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:0;width:512px;height:512px;background:transparent;display:flex;align-items:center;justify-content:center;">
        <div style="width:480px;height:480px;border-radius:112px;background:linear-gradient(145deg,#ffffff 0%,#f1f5f9 100%);border:8px solid rgba(23,38,77,0.08);display:flex;align-items:center;justify-content:center;box-sizing:border-box;">
          <img src="${monogramClean}" style="width:340px;height:340px;object-fit:contain;" />
        </div>
      </body>
    </html>
  `);
  await page.screenshot({ path: path.join(publicDir, 'favicon.png'), omitBackground: true });

  // 2. Generate 180x180 Apple Touch Icon (solid background required by iOS)
  await page.setViewport({ width: 180, height: 180, deviceScaleFactor: 1 });
  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:0;width:180px;height:180px;background:linear-gradient(145deg,#ffffff 0%,#f1f5f9 100%);display:flex;align-items:center;justify-content:center;">
        <img src="${monogramClean}" style="width:124px;height:124px;object-fit:contain;" />
      </body>
    </html>
  `);
  await page.screenshot({ path: path.join(publicDir, 'apple-touch-icon.png') });

  // 3. Generate 1200x630 Open Graph Share Banner (WhatsApp, LinkedIn, X, Telegram preview)
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            width: 1200px; height: 630px;
            background: radial-gradient(circle at 80% 25%, #1e3366 0%, #111d3a 55%, #0b1328 100%);
            font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
            color: #ffffff;
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 64px 76px;
          }
        </style>
      </head>
      <body>
        <!-- Ambient Gold Glow -->
        <div style="position:absolute;top:-120px;right:-80px;width:560px;height:560px;background:radial-gradient(circle,rgba(209,173,79,0.22) 0%,transparent 70%);filter:blur(40px);"></div>
        <div style="position:absolute;bottom:-160px;left:-100px;width:520px;height:520px;background:radial-gradient(circle,rgba(56,189,248,0.16) 0%,transparent 70%);filter:blur(45px);"></div>

        <!-- Decorative Candlestick Silhouette on Right -->
        <div style="position:absolute;right:72px;bottom:70px;display:flex;align-items:flex-end;gap:22px;opacity:0.18;">
          <div style="display:flex;flex-direction:column;align-items:center;">
            <div style="width:2px;height:36px;background:#94a3b8;"></div>
            <div style="width:18px;height:90px;background:#38BDF8;border-radius:4px;"></div>
            <div style="width:2px;height:28px;background:#94a3b8;"></div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;">
            <div style="width:2px;height:44px;background:#94a3b8;"></div>
            <div style="width:18px;height:130px;background:#D1AD4F;border-radius:4px;"></div>
            <div style="width:2px;height:32px;background:#94a3b8;"></div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;">
            <div style="width:2px;height:30px;background:#94a3b8;"></div>
            <div style="width:18px;height:165px;background:#10B981;border-radius:4px;"></div>
            <div style="width:2px;height:40px;background:#94a3b8;"></div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;">
            <div style="width:2px;height:48px;background:#94a3b8;"></div>
            <div style="width:18px;height:210px;background:#D1AD4F;border-radius:4px;"></div>
            <div style="width:2px;height:34px;background:#94a3b8;"></div>
          </div>
        </div>

        <!-- Top Brand Row -->
        <div style="display:flex;align-items:center;justify-content:space-between;position:relative;z-index:2;">
          <div style="display:flex;align-items:center;gap:18px;">
            <img src="${monogramWhite}" style="height:64px;width:auto;object-fit:contain;" />
            <img src="${wordmarkWhite}" style="height:46px;width:auto;object-fit:contain;" />
          </div>
          <div style="display:inline-flex;align-items:center;gap:10px;padding:10px 20px;border-radius:999px;background:rgba(255,255,255,0.06);border:1px solid rgba(209,173,79,0.45);font-size:16px;font-weight:700;letter-spacing:0.08em;color:#D1AD4F;text-transform:uppercase;">
            <span style="width:9px;height:9px;border-radius:50%;background:#10B981;"></span>
            Personal Trading Laboratory
          </div>
        </div>

        <!-- Center Headline -->
        <div style="position:relative;z-index:2;max-width:820px;">
          <h1 style="font-size:64px;font-weight:800;line-height:1.1;letter-spacing:-0.025em;margin-bottom:22px;">
            The market doesn't wait.<br/>
            <span style="color:#D1AD4F;">Neither should you.</span>
          </h1>
          <p style="font-family:'Inter',sans-serif;font-size:25px;font-weight:400;line-height:1.45;color:#cbd5e1;">
            Signals, visual market analytics &amp; white-label trading infrastructure — built for traders who are serious about growing.
          </p>
        </div>

        <!-- Bottom Feature Pills -->
        <div style="display:flex;align-items:center;gap:16px;position:relative;z-index:2;">
          <div style="padding:10px 20px;border-radius:12px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);font-size:18px;font-weight:600;color:#ffffff;">
            SignalQ · Real-time Signals
          </div>
          <div style="padding:10px 20px;border-radius:12px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);font-size:18px;font-weight:600;color:#ffffff;">
            Bubble Markets · Visual Heatmaps
          </div>
          <div style="padding:10px 20px;border-radius:12px;background:rgba(209,173,79,0.15);border:1px solid rgba(209,173,79,0.45);font-size:18px;font-weight:600;color:#D1AD4F;">
            B2B White-label
          </div>
        </div>
      </body>
    </html>
  `);
  await page.screenshot({ path: path.join(publicDir, 'og-image.png') });

  await browser.close();
  console.log('Generated favicon.png, apple-touch-icon.png, and og-image.png!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

