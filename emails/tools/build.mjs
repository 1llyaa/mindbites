// Compiles emails/welcome.mjml and fills in image URLs.
//   emails/welcome.html       -> production: Shopify Files CDN URLs from emails/images/urls.json
//   emails/tools/preview.html -> local preview: relative paths to emails/images/
// Usage: node emails/tools/build.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const compiled = execFileSync('npx', ['--yes', 'mjml@4.15.3', join(root, 'welcome.mjml'), '-s', '--config.validationLevel=strict'], {
  encoding: 'utf8',
});

const fill = (html, urlFor) => html.replace(/%%([\w.-]+)%%/g, (_, file) => urlFor(file));

writeFileSync(join(root, 'tools/preview.html'), fill(compiled, (file) => `../images/${file}`));

const urlsPath = join(root, 'images/urls.json');
const urls = existsSync(urlsPath) ? JSON.parse(readFileSync(urlsPath, 'utf8')) : {};
const missing = [];
const production = fill(compiled, (file) => urls[file] || (missing.push(file), `%%${file}%%`));
writeFileSync(join(root, 'welcome.html'), production);

const kb = (Buffer.byteLength(production) / 1024).toFixed(1);
console.log(`welcome.html ${kb} KB${Number(kb) > 100 ? '  (over 100 KB: Gmail will clip it)' : ''}`);
if (missing.length) console.log(`No CDN URL yet for: ${missing.join(', ')}`);
