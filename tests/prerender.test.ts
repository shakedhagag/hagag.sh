import { allPosts } from 'content-collections';
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vite-plus/test';
import { escapeHtml } from '@/lib/escape-html';
import {
  allShareCards,
  NOTES_CARD,
  ogImagePath,
  SITE_CARD,
} from '@/lib/share-cards';

const ROOT = join(import.meta.dirname, '..');
const OUT_DIR = join(ROOT, 'dist/client');

const pages = allShareCards(allPosts).filter(card => card.kind !== 'site');

function readPage(slug: string) {
  const file = join(OUT_DIR, 'posts', encodeURIComponent(slug), 'index.html');
  expect(existsSync(file), `missing ${relative(ROOT, file)}`).toBe(true);
  return readFileSync(file, 'utf8');
}

describe('prerendered pages', () => {
  it('has a build to check (run `vp build` first)', () => {
    expect(existsSync(OUT_DIR)).toBe(true);
  });

  it('renders a standalone homepage with a crawlable notes archive', () => {
    const home = readFileSync(join(OUT_DIR, 'index.html'), 'utf8');
    expect(home).toContain(SITE_CARD.title);
    expect(home).toContain('href="/posts"');
    expect(home).toMatch(/<main\b[^>]*>[\s\S]*href="\/posts\/[^"]+"/);
    const archive = readPage('');
    for (const { slug } of allPosts.filter(post => !post.group)) {
      expect(archive).toContain(`href="/posts/${slug}"`);
    }
  });

  it.each(pages)('$slug is server-rendered', card => {
    const html = readPage(card.slug);
    expect(
      html.includes('Switched to client rendering'),
      `${card.slug} fell back to client rendering`
    ).toBe(false);

    const text = /<h1[^>]*>([^<]*)<\/h1>/.exec(html)?.[1];
    expect(text).toBe(escapeHtml(card.title));
  });

  it('ships both sound icons for the pre-paint flag to pick from', () => {
    const home = readFileSync(join(OUT_DIR, 'index.html'), 'utf8');
    expect(home).toMatch(/class="[^"]*\bnot-sound-on:hidden\b/);
    expect(home).toMatch(/class="(?:[^"]*\s)?sound-on:hidden\b/);
  });

  it('gives the notes archive its own share card', () => {
    const archive = readPage('');
    expect(archive).toContain(`<title>${NOTES_CARD.title} · hagag.sh</title>`);
    expect(archive).toContain(
      `<meta property="og:title" content="${NOTES_CARD.title}"/>`
    );
    expect(archive).toContain(ogImagePath(NOTES_CARD));
  });

  it.each([SITE_CARD, NOTES_CARD, ...pages])('$slug has an OG image', card => {
    expect(existsSync(join(OUT_DIR, ogImagePath(card)))).toBe(true);
  });
});
