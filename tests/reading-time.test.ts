import { test } from 'node:test'
import assert from 'node:assert/strict'
import { addReadingTime, isChapterPath, readingMinutes } from '../.vitepress/reading-time.ts'

test('only numbered chapter pages get a reading time, in every language', () => {
  assert.ok(isChapterPath('guide/00-common/04-prompt-basics.md'))
  assert.ok(isChapterPath('en/guide/10-claude/01-getting-started.md'))
  assert.ok(isChapterPath('zh-hant/guide/30-ai-sdlc/10-practice.md'))
  assert.ok(!isChapterPath('guide/00-common/README.md'))
  assert.ok(!isChapterPath('guide/00-common/prompt-library.md'))
  assert.ok(!isChapterPath('guide/index.md'))
  assert.ok(!isChapterPath('index.md'))
})

test('Korean counts 500 letters a minute, and a Latin word counts as one', () => {
  assert.equal(readingMinutes('가'.repeat(1000), 'ko'), 2)
  // 250 Hangul letters + 250 English words = 500 units
  assert.equal(readingMinutes(`${'가'.repeat(250)} ${'word '.repeat(250)}`, 'ko'), 1)
})

test('English and Spanish count words', () => {
  assert.equal(readingMinutes('word '.repeat(2300), 'en'), 10)
  assert.equal(readingMinutes('palabra '.repeat(2200), 'es'), 10)
})

test('Japanese and Chinese count characters', () => {
  assert.equal(readingMinutes('あ'.repeat(1500), 'ja'), 3)
  assert.equal(readingMinutes('字'.repeat(1200), 'zh-hans'), 3)
  assert.equal(readingMinutes('字'.repeat(1200), 'zh-hant'), 3)
})

test('code blocks, tags, link targets, images and footnote notes are not counted', () => {
  const body = '가'.repeat(500)
  const noise = [
    '```',
    '가'.repeat(5000),
    '```',
    '<Quiz id="ch4-what" />',
    '![긴 그림 설명 '.concat('가'.repeat(5000), '](assets/a.svg)'),
    '[링크](https://example.com/아주긴주소아주긴주소)',
    `[^note]: ${'가'.repeat(5000)}`,
  ].join('\n')
  // body 500 + the link text "링크" 2 = 502 units, still one minute
  assert.equal(readingMinutes(`${body}\n${noise}`, 'ko'), 1)
})

test('a very short page still says one minute', () => {
  assert.equal(readingMinutes('짧은 글', 'ko'), 1)
})

test('the reading time goes right after the first title, in the page language', () => {
  const html = '<h1 id="a" tabindex="-1">4장 <a class="header-anchor" href="#a">​</a></h1>\n<p>본문</p><h1>둘째</h1>'
  const out = addReadingTime(html, 7, 'ko')
  assert.equal(out, '<h1 id="a" tabindex="-1">4장 <a class="header-anchor" href="#a">​</a></h1>\n<p class="reading-time">읽는 데 약 7분</p>\n<p>본문</p><h1>둘째</h1>')
  assert.match(addReadingTime('<h1>x</h1>', 3, 'en'), /<p class="reading-time">About 3 min read<\/p>/)
  assert.match(addReadingTime('<h1>x</h1>', 3, 'ja'), /読了の目安 約3分/)
  assert.match(addReadingTime('<h1>x</h1>', 3, 'zh-hans'), /阅读约 3 分钟/)
  assert.match(addReadingTime('<h1>x</h1>', 3, 'zh-hant'), /閱讀約 3 分鐘/)
  assert.match(addReadingTime('<h1>x</h1>', 3, 'es'), /Lectura de unos 3 min/)
})

test('a page without a title is left alone', () => {
  assert.equal(addReadingTime('<p>본문</p>', 3, 'ko'), '<p>본문</p>')
})
