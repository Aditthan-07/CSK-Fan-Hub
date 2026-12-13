import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const validation = require('../src/validation.js');

const ROOT = path.resolve(import.meta.dirname, '..');
const indexHtml = fs.readFileSync(path.join(ROOT, 'Index.html'), 'utf8');

function assertCaseExactFileExists(relPath) {
  const cleanRel = relPath.replace(/^\.\//, '');
  const fullPath = path.join(ROOT, cleanRel);
  assert.equal(fs.existsSync(fullPath), true, `Missing referenced asset: ${relPath}`);
  const actualName = path.basename(fs.realpathSync.native(fullPath));
  assert.equal(actualName, path.basename(cleanRel), `Case mismatch for asset: ${relPath}`);
}

describe('CSK-Fan-Hub HTML, assets, and DOM safety', () => {
  it('resolves all static local asset references with exact casing', () => {
    const refs = [...indexHtml.matchAll(/(?:src|href|poster)=["']([^"']+)["']/g)]
      .map((m) => m[1])
      .filter(
        (r) =>
          !r.startsWith('http') &&
          !r.startsWith('#') &&
          !r.startsWith('data:') &&
          !r.includes('${')
      );
    assert.ok(refs.length >= 20, 'Expected at least 20 local asset references');
    for (const ref of refs) {
      assertCaseExactFileExists(ref);
    }
  });

  it('includes SEO metadata, viewport access, and safe toast DOM creation', () => {
    assert.match(indexHtml, /<html lang="en">/);
    assert.doesNotMatch(indexHtml, /user-scalable=no/i);
    assert.match(indexHtml, /<meta property="og:title"/);
    assert.match(indexHtml, /<meta property="og:image"/);
    assert.doesNotMatch(indexHtml, /toast\.innerHTML\s*=/);
    assert.match(indexHtml, /clearTimeout\(this\.toastTimer\)/);
  });
});

describe('CSKValidation fan pledge form rules', () => {
  it('validates fan name, email, and message rules accurately', () => {
    assert.equal(validation.validateFanName('Aditthan'), true);
    assert.equal(validation.validateFanName(' A '), false);

    assert.equal(validation.validateFanEmail('fan@csk.in'), true);
    assert.equal(validation.validateFanEmail('invalid-email'), false);

    assert.equal(validation.validateFanMessage('Whistle Podu Forever!'), true);
    assert.equal(validation.validateFanMessage('Short'), false);
  });

  it('aggregates field validation results for full form submission', () => {
    const good = validation.validateFanForm({
      name: 'Dhoni Fan',
      email: 'thala7@yellowarmy.org',
      message: 'Bleed yellow every season since 2008!',
    });
    assert.equal(good.valid, true);
    assert.deepEqual(good.fields, { fanName: true, fanEmail: true, fanMessage: true });

    const bad = validation.validateFanForm({
      name: 'A',
      email: 'bad',
      message: 'hi',
    });
    assert.equal(bad.valid, false);
    assert.deepEqual(bad.fields, { fanName: false, fanEmail: false, fanMessage: false });
  });
});
