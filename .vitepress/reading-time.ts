// Shows "about N minutes" right under each chapter title, counted from the page source at build time.
// Readers see how long a chapter takes before they start (online courses list minutes per lesson).

import type { FootnoteLang } from './footnotes'

type Lang = FootnoteLang

// numbered chapter files only: guide/<stage>/NN-slug.md, with an optional language folder in front
const CHAPTER = /^(?:(?:en|ja|zh-hans|zh-hant|es)\/)?guide\/[^/]+\/\d\d-[^/]+\.md$/

export function isChapterPath(relativePath: string): boolean {
  return CHAPTER.test(relativePath)
}

// units per minute: letters for Korean, Japanese and Chinese (a Latin word counts as one), words otherwise
const RATE: Record<Lang, number> = { ko: 500, ja: 500, 'zh-hans': 400, 'zh-hant': 400, en: 230, es: 220 }

const CJK_UNIT = /[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|[A-Za-z0-9À-ɏ]+/gu
const WORD = /[\p{L}\p{N}]+/gu

// what a reader actually reads: no code, no tags, no image descriptions, no link targets, no footnote notes
function readableText(src: string): string {
  return src
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, '')
    .replace(/^\[\^[^\]]+\]:.*$/gm, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/<[^>\n]+>/g, '')
}

export function readingMinutes(src: string, lang: Lang): number {
  const text = readableText(src)
  const units = (text.match(lang === 'en' || lang === 'es' ? WORD : CJK_UNIT) ?? []).length
  return Math.max(1, Math.round(units / RATE[lang]))
}

const LABEL: Record<Lang, (n: number) => string> = {
  ko: (n) => `읽는 데 약 ${n}분`,
  en: (n) => `About ${n} min read`,
  ja: (n) => `読了の目安 約${n}分`,
  'zh-hans': (n) => `阅读约 ${n} 分钟`,
  'zh-hant': (n) => `閱讀約 ${n} 分鐘`,
  es: (n) => `Lectura de unos ${n} min`,
}

export function addReadingTime(html: string, minutes: number, lang: Lang): string {
  const end = html.indexOf('</h1>')
  if (end < 0) return html
  const at = end + '</h1>'.length
  return `${html.slice(0, at)}\n<p class="reading-time">${LABEL[lang](minutes)}</p>${html.slice(at)}`
}
