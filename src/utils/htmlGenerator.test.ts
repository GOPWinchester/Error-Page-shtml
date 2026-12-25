import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_STUDIO_CONFIG,
  ERROR_PAGES,
  SSI_VARIABLES,
} from '../data/errorPages';
import {
  generateCpanelReadme,
  generateErrorPageHtml,
  generateHtaccessSnippet,
  sanitizeUrl,
} from './htmlGenerator';
import { buildZipBytes, crc32 } from './zipBuilder';

const EXPECTED_CODES = [
  400, 401, 402, 403, 404, 405, 406, 407, 408, 409,
  410, 411, 412, 413, 414, 415, 416, 417, 422, 423, 424,
  500, 501, 502, 503, 504, 505, 506, 507, 510,
];

test('catalog contains all 30 requested HTTP status codes with unique Persian content', () => {
  const actualCodes = ERROR_PAGES.map((p) => p.code);
  assert.deepEqual(actualCodes, EXPECTED_CODES);
  assert.equal(ERROR_PAGES.length, 30);

  for (const page of ERROR_PAGES) {
    assert.ok(page.persianTitle.length > 3, `Missing Persian title for ${page.code}`);
    assert.ok(page.slogan.length > 6, `Missing slogan for ${page.code}`);
    assert.ok(page.description.length > 15, `Missing description for ${page.code}`);
  }
});

test('cPanel HTML export embeds all 6 SSI directives and stays self-contained', () => {
  const page404 = ERROR_PAGES.find((p) => p.code === 404)!;
  const html = generateErrorPageHtml(page404, DEFAULT_STUDIO_CONFIG, {
    simulateSsi: false,
  });

  assert.ok(html.startsWith('<!DOCTYPE html>'));
  assert.ok(html.includes('<html lang="fa" dir="rtl">'));
  assert.ok(html.includes('<style>'));
  assert.ok(html.includes('class="horizon-svg"'));
  assert.ok(!html.includes('<img'), 'Must not rely on external images');

  for (const ssi of SSI_VARIABLES) {
    assert.ok(
      html.includes(ssi.tag),
      `Expected cPanel SSI directive ${ssi.tag} in generated HTML`
    );
  }
});

test('disabling Google Font and specific SSI variables removes external links and toggled SSI tags', () => {
  const page503 = ERROR_PAGES.find((p) => p.code === 503)!;
  const html = generateErrorPageHtml(
    page503,
    {
      ...DEFAULT_STUDIO_CONFIG,
      siteName: 'آسمان وب',
      includeGoogleFont: false,
      enabledSsi: {
        ...DEFAULT_STUDIO_CONFIG.enabledSsi,
        HTTP_USER_AGENT: false,
        HTTP_REFERER: false,
      },
    },
    { simulateSsi: false }
  );

  assert.ok(!html.includes('fonts.googleapis.com'));
  assert.ok(html.includes('آسمان وب'));
  assert.ok(!html.includes('<!--#echo var="HTTP_USER_AGENT" -->'));
  assert.ok(!html.includes('<!--#echo var="HTTP_REFERER" -->'));
  assert.ok(html.includes('<!--#echo var="REMOTE_ADDR" -->'));
});

test('preview mode simulates SSI variables instead of leaving raw SSI comments', () => {
  const page403 = ERROR_PAGES.find((p) => p.code === 403)!;
  const html = generateErrorPageHtml(page403, DEFAULT_STUDIO_CONFIG, {
    simulateSsi: true,
  });

  assert.ok(!html.includes('<!--#echo var='));
  assert.ok(html.includes('185.110.24.91'));
  assert.ok(html.includes(page403.sampleUri));
});

test('sanitizeUrl rejects javascript: URLs and preserves safe paths', () => {
  assert.equal(sanitizeUrl('javascript:alert(1)'), '/');
  assert.equal(sanitizeUrl('https://example.ir/home'), 'https://example.ir/home');
  assert.equal(sanitizeUrl('/index.php'), '/index.php');
});

test('zipBuilder generates a valid PKZIP archive for all 30 error pages plus helpers', () => {
  assert.equal(crc32(new TextEncoder().encode('123456789')), 0xcbf43926);

  const entries = [
    ...ERROR_PAGES.map((page) => ({
      name: `${page.code}.shtml`,
      content: generateErrorPageHtml(page, DEFAULT_STUDIO_CONFIG, {
        simulateSsi: false,
      }),
    })),
    { name: 'htaccess-error-pages.txt', content: generateHtaccessSnippet('shtml') },
    { name: 'README-cPanel.txt', content: generateCpanelReadme('shtml') },
  ];

  const zipBytes = buildZipBytes(entries);
  const view = new DataView(zipBytes.buffer);

  // Check local file header signature PK\x03\x04
  assert.equal(view.getUint32(0, true), 0x04034b50);
  // Check End of Central Directory signature PK\x05\x06 at tail - 22
  const eocdOffset = zipBytes.length - 22;
  assert.equal(view.getUint32(eocdOffset, true), 0x06054b50);
  // Check entry count = 32
  assert.equal(view.getUint16(eocdOffset + 8, true), 32);
  assert.equal(view.getUint16(eocdOffset + 10, true), 32);
});
