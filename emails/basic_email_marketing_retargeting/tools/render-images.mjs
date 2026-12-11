// Renders every [data-out] element of images.html to emails/basic_email_marketing_retargeting/images/ at 2x.
// Usage: node emails/basic_email_marketing_retargeting/tools/render-images.mjs   (needs Google Chrome installed)
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = pathToFileURL(join(here, 'images.html')).href;
const outDir = resolve(here, '../images');
mkdirSync(outDir, { recursive: true });

const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9800 + Math.floor(Math.random() * 100);
const profile = mkdtempSync(join(tmpdir(), 'mb-email-'));
const proc = spawn(
  chrome,
  ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'],
  { stdio: 'ignore' }
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
  try {
    target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
  } catch {}
  await sleep(200);
}

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  }
};
const send = (method, params = {}) =>
  new Promise((r) => {
    const i = ++id;
    pending.set(i, r);
    ws.send(JSON.stringify({ id: i, method, params }));
  });

await send('Emulation.setDeviceMetricsOverride', { width: 800, height: 2400, deviceScaleFactor: 2, mobile: false });
await send('Page.enable');
await send('Page.navigate', { url: source });
await sleep(2500);
await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
await sleep(500);

const { result } = await send('Runtime.evaluate', {
  expression: `JSON.stringify([...document.querySelectorAll('[data-out]')].map((el) => {
    const r = el.getBoundingClientRect();
    return { out: el.dataset.out, x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height };
  }))`,
  returnByValue: true,
});

for (const box of JSON.parse(result.result.value)) {
  const jpeg = box.out.endsWith('.jpg');
  const shot = await send('Page.captureScreenshot', {
    format: jpeg ? 'jpeg' : 'png',
    ...(jpeg ? { quality: 82 } : {}),
    captureBeyondViewport: true,
    clip: { x: box.x, y: box.y, width: box.width, height: box.height, scale: 1 },
  });
  writeFileSync(join(outDir, box.out), Buffer.from(shot.result.data, 'base64'));
  console.log(`${box.out}  ${Math.round(box.width * 2)}x${Math.round(box.height * 2)}`);
}

ws.close();
const exited = new Promise((r) => proc.once('exit', r));
proc.kill();
await exited;
rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
