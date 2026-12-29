// Weekly GEO tracking report: AI-assistant visits (GoatCounter), Google index and search
// performance (Search Console API), Bing clicks and impressions (Bing Webmaster API).
//   npm run geo:report            last seven full days, written to .geo-reports/<date>.md
// Settings come from the environment and are never stored in the repository:
//   GOATCOUNTER_TOKEN   required  GoatCounter API key ([username] → API, permission "Read statistics")
//   GSC_KEY_FILE        required  service-account JSON key; default ~/.config/hello-llm/gsc-service-account.json
//   BING_API_KEY        optional  Bing Webmaster API key; without it the Bing row says so
//   GEO_REPORT_COPY_DIR optional  also copy the report there (e.g. the Obsidian inbox)
// The report holds visit counts and search totals only, so it stays out of git (.gitignore).
import { createSign } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const SITE_URL = 'https://amecoder.github.io/hello-llm/'
const GOATCOUNTER_SITE = 'https://hello-ai.goatcounter.com'
const SITE_UTC_OFFSET = '+09:00'
const DEFAULT_KEY_FILE = join(homedir(), '.config/hello-llm/gsc-service-account.json')
const OUT_DIR = '.geo-reports'
const INSPECT_CONCURRENCY = 8

// 2026-12-31 goals decided on 2026-12-03 (docs/plans/2026-12-03_GEO-트래킹-도구.md)
export const TARGETS = { indexed: 300, impressions: 100, aiVisits: 10 }
const TARGET_LABELS = { indexed: '구글 색인', impressions: '구글 노출(주)', aiVisits: 'AI 유입(주)' }

const AI_SERVICES = [
  ['ChatGPT', /(^|\.)chatgpt\.com$|^openai$|(^|\.)openai\.com$/i],
  ['Perplexity', /(^|\.)perplexity\.ai$|^perplexity$/i],
  ['Claude', /(^|\.)claude\.ai$|^claude$/i],
  ['Gemini', /^gemini\.google\.com$|^gemini$/i],
  ['Copilot', /(^|\.)copilot\.microsoft\.com$|^copilot$/i],
]

export function aiService(referrer) {
  return AI_SERVICES.find(([, re]) => re.test(referrer))?.[0] ?? null
}

export function referralSummary(refs, total) {
  const byService = {}
  let google = 0
  for (const { name, count } of refs) {
    const service = aiService(name)
    if (service) byService[service] = (byService[service] ?? 0) + count
    else if (name === 'Google') google += count
  }
  const ai = Object.values(byService).reduce((a, b) => a + b, 0)
  return { total, ai, google, byService, aiShare: total ? ai / total : 0 }
}

export function indexSummary(results) {
  const byCoverage = {}
  let indexed = 0
  let failed = 0
  for (const r of results) {
    if (r.error) {
      failed += 1
      continue
    }
    if (r.verdict === 'PASS') indexed += 1
    byCoverage[r.coverageState] = (byCoverage[r.coverageState] ?? 0) + 1
  }
  return { inspected: results.length - failed, indexed, failed, byCoverage }
}

export function searchSummary(rows = []) {
  return rows.reduce((s, r) => ({ clicks: s.clicks + r.clicks, impressions: s.impressions + r.impressions }), {
    clicks: 0,
    impressions: 0,
  })
}

export function parseBingDate(value) {
  const [, ms, sign, hh, mm] = value.match(/\/Date\((-?\d+)([+-])(\d\d)(\d\d)\)\//)
  const offset = (sign === '+' ? 1 : -1) * (Number(hh) * 60 + Number(mm)) * 60_000
  return new Date(Number(ms) + offset).toISOString().slice(0, 10)
}

export function bingSummary(days, { start, end }) {
  return searchSummary(
    days
      .map((d) => ({ day: parseBingDate(d.Date), clicks: d.Clicks, impressions: d.Impressions }))
      .filter((d) => d.day >= start && d.day <= end),
  )
}

const localDay = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function reportRange(today) {
  const day = (n) => localDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() - n))
  return { start: day(7), end: day(1) }
}

// GoatCounter reads a bare date as 00:00 UTC, which cuts the last day short at 09:00 in Seoul.
// Send the exact start and end of the days in the time zone set for the site (Asia/Seoul, no DST).
export function goatcounterQuery(range) {
  const utc = (day, time) => new Date(`${day}T${time}${SITE_UTC_OFFSET}`).toISOString().replace('.000Z', 'Z')
  return `start=${utc(range.start, '00:00:00')}&end=${utc(range.end, '23:59:59')}`
}

export function isMain(moduleUrl, scriptPath) {
  return scriptPath !== undefined && moduleUrl === pathToFileURL(scriptPath).href
}

export function judge(values) {
  return Object.entries(TARGETS).map(([key, target]) => {
    const value = values[key] ?? null
    return { key, label: TARGET_LABELS[key], value, target, met: value === null ? null : value >= target }
  })
}

export function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
}

export function missingSettings(env, fileExists) {
  const missing = []
  if (!env.GOATCOUNTER_TOKEN) missing.push('GOATCOUNTER_TOKEN')
  if (!fileExists(env.GSC_KEY_FILE ?? DEFAULT_KEY_FILE)) missing.push('GSC_KEY_FILE')
  return missing
}

export function serviceAccountJwt(account, now = Math.floor(Date.now() / 1000)) {
  const part = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url')
  const head = part({ alg: 'RS256', typ: 'JWT' })
  const claims = part({
    iss: account.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })
  const sig = createSign('RSA-SHA256').update(`${head}.${claims}`).sign(account.private_key).toString('base64url')
  return `${head}.${claims}.${sig}`
}

const percent = (x) => `${Math.round(x * 100)}%`

export function renderReport({ date, range, referrals, index, sitemapSize, search, bing }) {
  const services = Object.entries(referrals.byService).map(([k, v]) => `${k} ${v}`).join(', ') || '없음'
  const coverage = Object.entries(index.byCoverage).map(([k, v]) => `- ${k}: ${v}쪽`).join('\n')
  const bingCell = bing ? `클릭 ${bing.clicks}회, 노출 ${bing.impressions}회` : '키 없음 (BING_API_KEY)'
  const rows = judge({ indexed: index.indexed, impressions: search.impressions, aiVisits: referrals.ai })
  const verdict = (met) => (met === null ? '값 없음' : met ? '달성' : '미달')
  return `---
type: report
project: hello-llm
created: ${date}
tags: [리포트, GEO, 트래킹]
---

# GEO 트래킹 ${date}

기간: ${range.start} ~ ${range.end} (7일). 구글 검색 실적은 2~3일 늦게 채워진다.

| 항목 | 값 |
|---|---|
| 전체 방문 | ${referrals.total}회 |
| AI 서비스 유입 | ${referrals.ai}회 (전체 ${referrals.total}회의 ${percent(referrals.aiShare)}) |
| AI 서비스별 | ${services} |
| 구글 검색 유입 (GoatCounter) | ${referrals.google}회 |
| 구글 색인 | ${index.indexed}쪽 / 사이트맵 ${sitemapSize}쪽 |
| 구글 검색 실적 | 클릭 ${search.clicks}회, 노출 ${search.impressions}회 |
| Bing 클릭·노출 | ${bingCell} |
| Bing AI 인용 | API 없음 — Bing Webmaster 「AI Performance」 화면에서 확인 |

## 목표 대비 (2026-12-31)

| 지표 | 값 | 목표 | 판정 |
|---|---|---|---|
${rows.map((r) => `| ${r.label} | ${r.value ?? '-'} | ${r.target} | ${verdict(r.met)} |`).join('\n')}

## 구글 색인 상태 (검사 ${index.inspected}쪽${index.failed ? `, 실패 ${index.failed}쪽` : ''})

${coverage || '- 검사 결과 없음'}
`
}

async function getJson(url, init) {
  const res = await fetch(url, init)
  if (!res.ok) throw new Error(`${new URL(url).host}: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`)
  return res.json()
}

async function goatcounter(token, range) {
  const q = goatcounterQuery(range)
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
  const total = await getJson(`${GOATCOUNTER_SITE}/api/v0/stats/total?${q}`, { headers })
  const refs = await getJson(`${GOATCOUNTER_SITE}/api/v0/stats/toprefs?${q}&limit=100`, { headers })
  return referralSummary(refs.stats ?? [], total.total)
}

async function googleToken(keyFile) {
  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion: serviceAccountJwt(JSON.parse(readFileSync(keyFile, 'utf-8'))),
  })
  return (await getJson('https://oauth2.googleapis.com/token', { method: 'POST', body })).access_token
}

async function searchPerformance(token, range) {
  const site = encodeURIComponent(SITE_URL)
  const json = await getJson(`https://www.googleapis.com/webmasters/v3/sites/${site}/searchAnalytics/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ startDate: range.start, endDate: range.end, dimensions: ['date'], type: 'web', dataState: 'all' }),
  })
  return searchSummary(json.rows)
}

async function inspectAll(token, urls) {
  const results = []
  let next = 0
  const worker = async () => {
    while (next < urls.length) {
      const url = urls[next++]
      try {
        const json = await getJson('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE_URL }),
        })
        results.push(json.inspectionResult.indexStatusResult)
      } catch (err) {
        results.push({ error: err.message })
      }
    }
  }
  await Promise.all(Array.from({ length: INSPECT_CONCURRENCY }, worker))
  return results
}

async function bingStats(key, range) {
  const json = await getJson(
    `https://ssl.bing.com/webmaster/api.svc/json/GetRankAndTrafficStats?siteUrl=${encodeURIComponent(SITE_URL)}&apikey=${key}`,
  )
  return bingSummary(json.d ?? [], range)
}

async function main() {
  const env = process.env
  const missing = missingSettings(env, existsSync)
  if (missing.length) throw new Error(`설정이 없습니다: ${missing.join(', ')} — docs/plans/2026-12-03_GEO-트래킹-도구.md 「준비」 참고`)
  const now = new Date()
  const range = reportRange(now)
  const referrals = await goatcounter(env.GOATCOUNTER_TOKEN, range)
  const token = await googleToken(env.GSC_KEY_FILE ?? DEFAULT_KEY_FILE)
  const search = await searchPerformance(token, range)
  const urls = sitemapUrls(await (await fetch(`${SITE_URL}sitemap.xml`)).text())
  console.log(`inspecting ${urls.length} page(s)…`)
  const index = indexSummary(await inspectAll(token, urls))
  const bing = env.BING_API_KEY ? await bingStats(env.BING_API_KEY, range) : null
  const date = localDay(now)
  const md = renderReport({ date, range, referrals, index, sitemapSize: urls.length, search, bing })
  mkdirSync(OUT_DIR, { recursive: true })
  const out = join(OUT_DIR, `${date}.md`)
  writeFileSync(out, md)
  console.log(`wrote ${out}`)
  if (env.GEO_REPORT_COPY_DIR) {
    const hhmm = `${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`
    const dir = join(env.GEO_REPORT_COPY_DIR, date)
    mkdirSync(dir, { recursive: true })
    const copy = join(dir, `${date} ${hhmm} [hello-llm]-GEO-트래킹 (리포트).md`)
    copyFileSync(out, copy)
    console.log(`copied to ${copy}`)
  }
}

if (isMain(import.meta.url, process.argv[1])) await main()
