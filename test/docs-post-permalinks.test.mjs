// docs-post-permalinks.test.mjs - the release-post permalink law.
//
// A dotted, slashless permalink (permalink: discussions/announcing-v1.0.0)
// makes Jekyll emit an EXTENSIONLESS file: Ruby reads the ".0" as a file
// extension, so Jekyll skips appending ".html". freestruct's page scanner
// matches only `.html`/`.htm`, so the page drops out of the sitemap (and the
// rest of the head seam) even though it serves 200. The trailing-slash form
// emits <slug>/index.html and is seen. Ported from eyestruct.
//
// Two legs: every post permalink carries the slash, and the index lists
// exactly the post files (one row each, linking the slash form), so a new
// post without an index row reds this too.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIR = join(ROOT, 'docs', 'discussions')

// The links in the index are absolute site paths, so the site's base is what they
// are checked against - and the base is `baseurl` in the docs config, not the name
// of the directory this checkout happens to sit in. Deriving it from the directory
// (`ROOT.split('/').pop()`) made the law depend on the clone name: checked out as
// `memstruct-clone`, a correct index matched nothing and the test failed for a
// reason no author could see in the diff.
const CONFIG = readFileSync(join(ROOT, 'docs', '_config.yml'), 'utf8')
const BASE = CONFIG.match(/^baseurl:\s*(\S+)(?:\s+#.*)?$/m)?.[1]?.replace(/\/$/, '')
assert.ok(BASE, 'docs/_config.yml: baseurl is what the index links are checked against')
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const posts = () => readdirSync(DIR).filter((f) => /^announcing-v.+\.md$/.test(f)).sort()

test('every release-post permalink ends with "/" (a dotted, slashless slug is invisible to the sitemap)', () => {
  const files = posts()
  assert.ok(files.length >= 1, 'expected the release posts to be present')
  for (const f of files) {
    const m = readFileSync(join(DIR, f), 'utf8').match(/^permalink:\s*(\S+)\s*$/m)
    assert.ok(m, `${f}: no permalink`)
    assert.match(
      m[1],
      /\/$/,
      `${f}: permalink "${m[1]}" must end with "/" so Jekyll emits index.html (a dotted, slashless slug is extensionless on disk and freestruct never sees it)`
    )
  }
})

test('the release-post index lists exactly the post files, by their slash permalinks', () => {
  const index = readFileSync(join(DIR, 'index.md'), 'utf8')
  const linked = [...index.matchAll(new RegExp(`\\]\\(${escape(BASE)}/discussions/(announcing-v[0-9.]+)/\\)`, 'g'))]
    .map((m) => `${m[1]}.md`)
    .sort()
  assert.deepEqual(
    linked,
    posts(),
    'every post file needs exactly one index row, and every row a post file (each row links the trailing-slash form)'
  )
})
