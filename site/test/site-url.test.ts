import { test } from 'node:test';
import assert from 'node:assert/strict';
import { siteUrl } from '../lib/site-url.ts';

test('a production build on Vercel without SITE_URL stops', () => {
    assert.throws(
        () => siteUrl({ VERCEL_ENV: 'production', VERCEL_URL: 'arc-study-abc.vercel.app' }),
        /SITE_URL/,
    );
});

test('SITE_URL is used as given, without a trailing slash', () => {
    assert.equal(
        siteUrl({ VERCEL_ENV: 'production', SITE_URL: 'https://arc-study.vercel.app/' }),
        'https://arc-study.vercel.app',
    );
});

test('a preview without SITE_URL uses its own deployment address', () => {
    assert.equal(
        siteUrl({ VERCEL_ENV: 'preview', VERCEL_URL: 'arc-study-abc.vercel.app' }),
        'https://arc-study-abc.vercel.app',
    );
});

test('a local build points at the local server', () => {
    assert.equal(siteUrl({}), 'http://localhost:3000');
});
