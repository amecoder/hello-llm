import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

// Claude chapters 7 and 8 were split in two on 2026-12-08 and 9-12 moved to 11-14. The old addresses stay
// reachable as plain pages in public/ that point to the new chapters (and carry the reader's #anchor along).
const ROOT = join(import.meta.dirname, '..')
const LOCALES = ['', 'en/', 'ja/', 'zh-hans/', 'zh-hant/', 'es/']
const MOVED: Record<string, readonly string[]> = {
  '07-projects-tools': ['07-projects', '08-connectors-skills'],
  '08-cowork': ['09-cowork', '10-cowork-browser-safety'],
  '09-privacy': ['11-privacy'],
  '10-voice-mobile': ['12-voice-mobile'],
  '11-practice': ['13-practice'],
  '12-expert': ['14-expert'],
}

test('every old Claude chapter address has a page that links to where it went', () => {
  for (const locale of LOCALES) {
    for (const [old, targets] of Object.entries(MOVED)) {
      const page = join(ROOT, 'public', locale, 'guide/10-claude', `${old}.html`)
      assert.ok(existsSync(page), `${locale}${old}: missing`)
      const html = readFileSync(page, 'utf8')
      assert.match(html, /<meta name="robots" content="noindex">/, `${locale}${old}: must not be indexed`)
      for (const t of targets) {
        assert.ok(existsSync(join(ROOT, locale, 'guide/10-claude', `${t}.md`)), `${locale}${t}: target chapter missing`)
        assert.ok(html.includes(`href="${t}.html"`), `${locale}${old}: no link to ${t}`)
      }
    }
  }
})

test('the old pages are not chapters of their own any more', () => {
  for (const locale of LOCALES) {
    for (const old of Object.keys(MOVED)) {
      assert.equal(existsSync(join(ROOT, locale, 'guide/10-claude', `${old}.md`)), false, `${locale}${old}.md`)
    }
  }
})

test('an old chapter 7 or 8 address sends each #anchor to the chapter that now holds that section', () => {
  const html = readFileSync(join(ROOT, 'public/guide/10-claude/07-projects-tools.html'), 'utf8')
  const map = JSON.parse(html.match(/const MAP = (\{.*?\});/s)![1]) as Record<string, string>
  assert.equal(map['커넥터-—-다른-앱과-연결하기'], '08-connectors-skills')
  assert.equal(map['프로젝트-—-자료와-지침을-한곳에'], '07-projects')
  const target = readFileSync(join(ROOT, 'guide/10-claude/08-connectors-skills.md'), 'utf8')
  assert.match(target, /^## 커넥터 — 다른 앱과 연결하기$/m)
})
