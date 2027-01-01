/** Validate the offline source materials. No downloads, package installs or writes. */
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve, sep } from 'node:path';
const base = dirname(fileURLToPath(import.meta.url));
const input = resolve(base, process.argv[2] || 'materials');
const text = readFileSync(join(input, 'portfolio.json'), 'utf8');
const data = JSON.parse(text);
const files = new Set();
function local(path) {
  assert.ok(path.startsWith('assets/'), path);
  const p = resolve(input, path);
  assert.ok(p.startsWith(input + sep), path);
  assert.ok(statSync(p).isFile() && statSync(p).size > 0, path);
  files.add(path);
  return p;
}
function bilingual(obj, id) {
  for (const lang of ['ar', 'en']) assert.ok(obj?.[lang]?.trim(), id + ' ' + lang);
}
const get = (id) => {
  const object = data.cases.find(c => c.id === id);
  assert.ok(object, id);
  return object.data;
};
function image(photo) {
  bilingual(photo.alt, photo.src);
  assert.ok(photo.width > 0 && photo.height > 0, photo.src);
  local(photo.src);
}
const ids = data.cases.map(c => c.id);
assert.equal(ids.length, new Set(ids).size);
assert.ok(ids.length >= 8);
assert.ok(!/حرص|hirs\b/i.test(text.normalize('NFKD').replace(/\p{M}/gu,'')));
for (const c of data.cases) {
  for (const key of ['title','question','role','result','recommendation','source','type']) bilingual(c[key], c.id + ' / ' + key);
  assert.ok(/^[a-z0-9-]+$/.test(c.id));
  if (c.period !== null) {
    assert.ok([2,4].includes(c.period.length));
    for (const d of c.period) assert.equal(new Date(d).toISOString().slice(0,10),d);
  }
  c.images.forEach(image);
  if (c.creativeUrl) assert.equal(new URL(c.creativeUrl).protocol,'https:');
}
image(data.profile.portrait);
for (const path of Object.values(data.profile.downloads)) {
  assert.equal(readFileSync(local(path)).subarray(0,5).toString(), '%PDF-');
}
for (const video of data.creatives) {
  image(video.poster);
  assert.equal(new URL(video.url).protocol,'https:');
}
assert.equal(data.creatives.length,new Set(data.creatives.map(v => v.url)).size);
for (const demo of data.demos) {
  image(demo.poster);
  const s = readFileSync(local(demo.url),'utf8');
  assert.ok(s.includes('data-demo=') && s.includes('preventDefault()'));
  for (const [,id] of s.matchAll(/href="#([^"]+)"/g)) assert.ok(s.includes('id="' + id + '"'),id);
}
const fonts = readFileSync(local('assets/fonts/fonts.css'),'utf8');
for (const [,name] of fonts.matchAll(/url\('\.\/([^']+)'\)/g)) local('assets/fonts/' + name);
for (const type of ['cairo','manrope','plex']) local('assets/fonts/' + type + '-LICENSE.txt');
const cents = n => Math.round(100*n);
const q=get('qelaa-45');
assert.equal(cents(q.form.spend/q.form.leads),cents(q.form.cpl));
assert.equal(cents(q.whatsapp.spend/q.whatsapp.chatStarts),cents(q.whatsapp.costPerChat));
for (const id of ['el-gezawy','doctor-plus']) {
  const {rows,totals} = get(id);
  assert.equal(rows.reduce((sum,row)=>sum+row.chatStarts,0),totals.chatStarts);
  assert.equal(rows.reduce((sum,row)=>sum+cents(row.spend),0),cents(totals.spend));
  if (totals.costPerChat) assert.equal(cents(totals.spend/totals.chatStarts),cents(totals.costPerChat));
}
const msg=get('qelaa-messages');
assert.equal(msg.decemberPaidContacts-msg.novemberPaidContacts,msg.netIncrease);
console.log('OK | ' + ids.length + ' cases, ' + data.creatives.length + ' reels, ' + data.demos.length + ' demos, ' + files.size + ' local assets. Checked content and calculations only.');
