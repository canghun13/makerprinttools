// Sets each sitemap <lastmod> to the date its page HTML last changed.
// Committed pages use the last git commit date; pages with uncommitted edits use today.
// Run after editing pages and before committing: node scripts/update-sitemap-lastmod.mjs
// Requires full git history (git fetch --unshallow if the clone is shallow).
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('..', import.meta.url).pathname;
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trimEnd();
if (git('rev-parse', '--is-shallow-repository') === 'true') {
  console.error('Shallow clone: run `git fetch --unshallow origin main` first so dates are correct.');
  process.exit(1);
}
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' });
const dirty = new Set(git('status', '--porcelain', '--untracked-files=all').split('\n').filter(Boolean).map(line => line.slice(3)));
const file = `${root}sitemap.xml`;
let changed = 0;
const xml = fs.readFileSync(file, 'utf8').replace(
  /<loc>https:\/\/makerprinttools\.com\/([^<]*)<\/loc><lastmod>([^<]*)<\/lastmod>/g,
  (whole, path, old) => {
    const page = `${path}index.html`;
    if (!fs.existsSync(`${root}${page}`)) throw Error(`Sitemap URL without a page: /${path}`);
    const date = dirty.has(page) ? today : git('log', '-1', '--format=%cs', '--', page);
    if (!date) throw Error(`No git history for ${page}`);
    if (date !== old) changed++;
    return `<loc>https://makerprinttools.com/${path}</loc><lastmod>${date}</lastmod>`;
  }
);
fs.writeFileSync(file, xml);
console.log(`Sitemap lastmod updated: ${changed} changed.`);
