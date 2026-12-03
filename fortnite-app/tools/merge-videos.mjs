// Merges data/videos-nuevos.json (downloaded by the Chrome extension's auto mode) into data/videos.json, then deletes it.
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
const NEW = new URL('../data/videos-nuevos.json', import.meta.url).pathname;
const ALL = new URL('../data/videos.json', import.meta.url).pathname;
if (!existsSync(NEW)) { console.log('nothing to merge'); process.exit(0); }
const id = (u) => (String(u).match(/\/item\/([^/]+)\//) || [])[1] || u;
const norm = (u) => String(u).replace(/\/webm-/, '/mp4-');
const nuevos = JSON.parse(readFileSync(NEW, 'utf8'));
const all = existsSync(ALL) ? JSON.parse(readFileSync(ALL, 'utf8')) : {};
const have = new Set(Object.values(all).flatMap((a) => [].concat(a).map(id)));
let names = 0, urls = 0;
for (const [name, list] of Object.entries(nuevos)) {
  if (!name || name === 'SIN NOMBRE') continue;
  for (const raw of [].concat(list)) {
    const u = norm(raw);
    if (!/^https:\/\/[^\s"']+$/.test(u) || have.has(id(u))) continue;
    if (!all[name]) { all[name] = []; names++; }
    if (!all[name].includes(u)) { all[name].push(u); urls++; }
    have.add(id(u));
  }
}
writeFileSync(ALL, JSON.stringify(all, null, 1));
unlinkSync(NEW);
console.log(`merged: ${names} new names, ${urls} new videos, total names ${Object.keys(all).length}`);
