import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'public', 'projects');

const PROJECTS = [
  { name: 'tbii',       url: 'https://tbii.ca' },
  { name: 'artisanhub', url: 'https://artisan-hub-zeta.vercel.app' },
  { name: 'momentum',   url: 'https://momentum-1cdx.vercel.app' },
  { name: 'farmsphere', url: 'https://farm-sphere-pi.vercel.app' },
  { name: 'resort-spa', url: 'https://resort-spa.vercel.app' },
  { name: 'raigee',     url: 'https://courageafemije.vercel.app' },
];

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  for (const project of PROJECTS) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });

    console.log(`Capturing ${project.name} → ${project.url}`);
    try {
      await page.goto(project.url, { waitUntil: 'networkidle2', timeout: 30000 });
      // Small delay for animations/lazy images
      await new Promise(r => setTimeout(r, 1500));

      const dest = path.join(OUT_DIR, `${project.name}.png`);
      await page.screenshot({ path: dest, clip: { x: 0, y: 0, width: 1280, height: 720 } });
      console.log(`  ✓ saved ${project.name}.png`);
    } catch (err) {
      console.error(`  ✗ ${project.name}: ${err.message}`);
    }
    await page.close();
  }

  await browser.close();
  console.log('Done!');
})();
