import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createUniqueSlug,
  formatBookmark,
  loadBookmarks,
  normalizeUrl,
  readBookmarks,
} from '../src/lib/bookmarks.js';

test('normalizes URLs with and without https', () => {
  assert.equal(normalizeUrl(' example.com/path '), 'https://example.com/path');
  assert.equal(normalizeUrl('http://example.com'), 'http://example.com/');
  assert.throws(() => normalizeUrl('javascript:alert(1)'), /Only http and https/);
});

test('recovers empty results from corrupted and invalid stored data', () => {
  assert.deepEqual(loadBookmarks(null), []);
  assert.deepEqual(loadBookmarks(''), []);
  assert.deepEqual(loadBookmarks('{invalid json'), []);
  assert.deepEqual(loadBookmarks(JSON.stringify({ url: 'https://example.com', slug: 'mona-1234' })), []);
  assert.deepEqual(loadBookmarks(JSON.stringify([{ url: 'https://example.com', slug: 1234 }])), []);
  assert.deepEqual(loadBookmarks(JSON.stringify([{ url: 'javascript:alert(1)', slug: 'mona-1234' }])), []);
  assert.deepEqual(readBookmarks(() => { throw new Error('storage unavailable'); }), []);
});

test('formats each bookmark with the exact separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2',
  );
});

test('generates a unique base62 slug with the mona prefix', () => {
  const bookmarks = [{ slug: 'mona-111111' }];
  let generation = 0;
  const slug = createUniqueSlug(bookmarks, (values) => values.fill(++generation));
  assert.equal(slug, 'mona-222222');
  assert.match(slug, /^mona-[a-zA-Z0-9]{6}$/);
});
