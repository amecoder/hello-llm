import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readingMinutes } from '../.vitepress/reading-time.ts'

const ROOT = join(import.meta.dirname, '..')
const read = (path: string) => readFileSync(join(ROOT, path), 'utf8')
const LIMIT = 300
const SERVICES = ['11-chatgpt', '10-claude', '12-gemini']

// the five-session path for first-time readers, one "### N회" block per session
const section = read('guide/index.md').split(/^## /m).find((s) => s.includes('{#first-path}')) ?? ''
const sessions = section.split(/^### /m).slice(1)

// what the path asks a first-time reader to read: folded "details" boxes are optional
function withoutFolds(md: string): string {
  const out: string[] = []
  let fold = ''
  for (const line of md.split('\n')) {
    if (fold) { if (line.trim() === fold) fold = ''; continue }
    const open = line.match(/^(:{3,}) details /)
    if (open) fold = open[1]
    else out.push(line)
  }
  assert.equal(fold, '', 'a details box is never closed')
  return out.join('\n')
}
const pathMinutes = (file: string) => readingMinutes(withoutFolds(read(`guide/${file}`)), 'ko')

test('the first-time path has five sessions, each with something to do and a finish line', () => {
  assert.equal(sessions.length, 5)
  sessions.forEach((s, i) => {
    assert.ok(s.startsWith(`${i + 1}회`), `session ${i + 1} is out of order`)
    assert.match(s, /^- \*\*읽기\*\*: .*\.md/m, `session ${i + 1}: nothing to read`)
    assert.match(s, /^- \*\*해 보기\*\*\(약 \d+분\): /m, `session ${i + 1}: no practice time`)
    assert.match(s, /^- \*\*여기까지 하면 끝\*\*: /m, `session ${i + 1}: no finish line`)
  })
})

test('the path fits in five hours for every service, even at half the usual reading speed', () => {
  const practice = sessions.reduce((sum, s) => sum + Number(s.match(/\*\*해 보기\*\*\(약 (\d+)분\)/)![1]), 0)
  const files = [...section.matchAll(/^- \*\*읽기\*\*: .*$/gm)].flatMap((l) => [...l[0].matchAll(/\]\((\d\d-[^)#]+\.md)/g)].map((m) => m[1]))
  const common = files.filter((f) => f.startsWith('00-common/'))
  assert.ok(common.length >= 6, 'required chapters are missing from the path')
  for (const service of SERVICES) {
    const own = files.filter((f) => f.startsWith(`${service}/`))
    assert.equal(own.length, 2, `${service}: needs its first chapter and its privacy chapter`)
    const reading = [...common, ...own].reduce((sum, f) => sum + pathMinutes(f), 0)
    assert.ok(reading * 2 + practice <= LIMIT, `${service}: ${reading * 2 + practice} minutes, over ${LIMIT}`)
  }
})

test('every exercise the path names exists in chapter 10', () => {
  const chapter = read('guide/00-common/10-practice.md')
  const named = [...section.matchAll(/\[과제 (\d)/g)].map((m) => m[1])
  assert.ok(named.length >= 6)
  for (const n of named) assert.ok(chapter.includes(`\n### 과제 ${n}. `), `no exercise ${n}`)
})

test('both landing pages send first-time readers to the path', () => {
  for (const page of ['index.md', 'guide/index.md']) {
    assert.match(read(page).split(/^---$/m)[1], /theme: brand\n\s+text: [^\n]*5시간[^\n]*\n\s+link: \/guide\/#first-path/, page)
  }
})
