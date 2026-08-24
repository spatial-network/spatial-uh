import { chromium } from 'playwright';
const dir = '/private/tmp/claude-501/-Users-kamyar-Documents-DeveloperZone-other-spatial-uh/8cee9662-26e6-4a70-b113-abcb47b9245e/scratchpad';
const browser = await chromium.launch();

const desktop = await browser.newPage({ viewport: { width: 1440, height: 200 } });
desktop.on('console', (msg) => { if (msg.type() === 'error') console.log('DESKTOP CONSOLE ERROR:', msg.text()); });
await desktop.goto('http://localhost:4322/', { waitUntil: 'networkidle' });
await desktop.screenshot({ path: `${dir}/header-desktop.png` });

const tablet = await browser.newPage({ viewport: { width: 820, height: 120 } });
await tablet.goto('http://localhost:4322/', { waitUntil: 'networkidle' });
await tablet.screenshot({ path: `${dir}/header-tablet.png` });

const mobile = await browser.newPage({ viewport: { width: 390, height: 120 } });
await mobile.goto('http://localhost:4322/', { waitUntil: 'networkidle' });
await mobile.screenshot({ path: `${dir}/header-mobile.png` });

console.log('saved');
await browser.close();
