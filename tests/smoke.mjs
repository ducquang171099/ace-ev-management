import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(root, rel));

const required = [
  'index.html',
  'assets/css/app.css',
  'assets/js/app.js',
  'assets/js/theme.js',
  'assets/logo-ace.png',
  'vercel.json',
];

for (const rel of required) {
  if (!exists(rel)) throw new Error('missing ' + rel);
}

const html = read('index.html');
const css = read('assets/css/app.css');
const app = read('assets/js/app.js');
const theme = read('assets/js/theme.js');

if (!html.includes('Fleet ACE | Quản trị cho thuê xe')) throw new Error('title missing');
if (!html.includes('assets/css/app.css')) throw new Error('css link missing');
if (!html.includes('assets/js/app.js')) throw new Error('app js missing');
if (!html.includes('assets/js/theme.js')) throw new Error('theme js missing');
if (!html.includes('Saira')) throw new Error('Saira missing');
if (html.includes('data:font/ttf;base64')) throw new Error('embedded Inter font still present');

if (!css.includes('--accent:#265A65') && !css.includes('--accent: #265A65')) throw new Error('accent token missing');
if (!css.includes('--gold:#C9A227') && !css.includes('--gold: #C9A227')) throw new Error('gold token missing');
if (!css.includes('#064D2D')) throw new Error('logo green missing');

if (!app.includes('Cửa hàng ACE')) throw new Error('ACE store copy missing');
if (!app.includes('2026-12-18')) throw new Error('demo date missing');
if (!app.includes('demo123')) throw new Error('demo password missing');
if (!app.includes('class="app"') && !app.includes("class=\"app\"")) throw new Error('Keyride .app shell missing');
if (!app.includes('btn pri') && !app.includes("btn pri")) throw new Error('Keyride primary button missing');
if (!app.includes('pill p-')) throw new Error('Keyride pills missing');
if (!app.includes('logo-ace.png')) throw new Error('logo path missing');
if (!app.includes('data-theme-toggle')) throw new Error('theme toggle missing');

if (!theme.includes('theme-ace')) throw new Error('theme-ace key missing');
if (!theme.includes('prefers-color-scheme')) throw new Error('system theme fallback missing');

console.log('smoke ok');
