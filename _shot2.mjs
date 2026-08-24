import { chromium } from 'playwright';
const dir = '/private/tmp/claude-501/-Users-kamyar-Documents-DeveloperZone-other-spatial-uh/8cee9662-26e6-4a70-b113-abcb47b9245e/scratchpad';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 200 }, deviceScaleFactor: 3 });
await page.goto('http://localhost:4322/', { waitUntil: 'networkidle' });
const box = await page.locator('.brand-group').boundingBox();
await page.screenshot({ path: `${dir}/brand-group-zoom.png`, clip: { x: box.x - 5, y: box.y - 5, width: box.width + 10, height: box.height + 10 } });
console.log('saved');
await browser.close();
