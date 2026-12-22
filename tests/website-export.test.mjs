import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const output = process.env.WEBSITE_EXPORT || fileURLToPath(new URL('../out', import.meta.url));
const html = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
const content = html.slice(html.indexOf('<body'), html.indexOf('</body>')).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');

test('lead with the story-first workspace, not a launched product', () => {
  assert.match(html, /<title>DK Swami Studios/);
  assert.match(content, /Turn raw footage/);
  assert.match(content, /Building a story-first video production workspace/);
  assert.match(content, /The editor is not publicly available/);
  assert.doesNotMatch(content, /Try now|Start free|Join the waitlist|<form\b/i);
});

test('product examples distinguish the revised section, untouched neighbors and future derivatives', () => {
  assert.match(content, /Design concept — not product UI/);
  assert.match(content, /01 and 03 stay approved/);
  assert.match(content, /Short-form derivatives come next/);
  assert.match(content, /Source time/);
  assert.match(content, /Cut time/);
});

test('static navigation, founder channels and metadata resolve with no fake form', () => {
  const ids = [...content.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, target] of content.matchAll(/href="#([^"#]+)"/g)) assert.ok(ids.includes(target), `Missing #${target}`);
  for (const id of ['main','top','venture','approach','work','founder','contact']) assert.ok(ids.includes(id), `Missing #${id}`);
  for (const url of ['https://www.linkedin.com/in/dkswami/','https://www.youtube.com/@iamdkswami','https://www.instagram.com/iamdkswami/']) assert.ok(content.includes(url));
  assert.match(html, /rel="canonical" href="https:\/\/dkswami\.in\/?"/);
  assert.match(html, /property="og:image" content="https:\/\/dkswami\.in\/opengraph-image\.png/);
  for (const asset of ['sitemap.xml','robots.txt','opengraph-image.png']) assert.ok(fs.existsSync(path.join(output,asset)));
});

test('publishable export excludes private strategy and source files', () => {
  for (const dir of ['docs','prototype','src','.git','node_modules']) assert.ok(!fs.existsSync(path.join(output,dir)));
  assert.doesNotMatch(content, /Kagaku Technology|Google for Startups|\/Users\//);
});

test('cinematic assets are shipped and hero responds to viewport', () => {
  assert.match(content, /studio-wide-1600\.webp/);
  assert.match(content, /studio-wide-800\.webp/);
  for (const name of ['studio-wide-1600.webp','studio-wide-800.webp','studio-detail.webp','studio-contact.webp']) {
    const file = fs.readFileSync(path.join(output,'studio',name));
    assert.equal(file.toString('ascii',8,12),'WEBP');
    assert.ok(file.length < 200_000, name);
  }
  assert.doesNotMatch(content,/Product planned|Planned AI-powered/);
});
