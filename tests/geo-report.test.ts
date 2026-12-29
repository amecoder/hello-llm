import { test } from 'node:test'
import assert from 'node:assert/strict'
import { generateKeyPairSync, createVerify } from 'node:crypto'
import {
  aiService,
  referralSummary,
  indexSummary,
  searchSummary,
  bingSummary,
  parseBingDate,
  reportRange,
  goatcounterQuery,
  isMain,
  judge,
  sitemapUrls,
  missingSettings,
  serviceAccountJwt,
  renderReport,
  TARGETS,
} from '../scripts/geo-report.mjs'

test('aiService recognises AI assistants among GoatCounter referrers', () => {
  assert.equal(aiService('chatgpt.com'), 'ChatGPT')
  assert.equal(aiService('openai'), 'ChatGPT')
  assert.equal(aiService('www.perplexity.ai'), 'Perplexity')
  assert.equal(aiService('claude.ai'), 'Claude')
  assert.equal(aiService('gemini.google.com'), 'Gemini')
  assert.equal(aiService('copilot.microsoft.com'), 'Copilot')
  assert.equal(aiService('Google'), null)
  assert.equal(aiService('(unknown)'), null)
  assert.equal(aiService('www.facebook.com'), null)
})

test('referralSummary counts AI and Google visits against the total', () => {
  const refs = [
    { name: '(unknown)', count: 9 },
    { name: 'chatgpt.com', count: 8 },
    { name: 'openai', count: 4 },
    { name: 'Google', count: 2 },
    { name: 'www.facebook.com', count: 1 },
  ]
  const s = referralSummary(refs, 27)
  assert.equal(s.total, 27)
  assert.equal(s.ai, 12)
  assert.equal(s.google, 2)
  assert.deepEqual(s.byService, { ChatGPT: 12 })
  assert.equal(s.aiShare, 12 / 27)
})

test('referralSummary with no visits has a zero share, not NaN', () => {
  assert.equal(referralSummary([], 0).aiShare, 0)
})

test('indexSummary counts pages Google has indexed and groups the rest by reason', () => {
  const s = indexSummary([
    { verdict: 'PASS', coverageState: 'Submitted and indexed' },
    { verdict: 'NEUTRAL', coverageState: 'URL is unknown to Google' },
    { verdict: 'NEUTRAL', coverageState: 'URL is unknown to Google' },
    { error: 'HTTP 429' },
  ])
  assert.equal(s.inspected, 3)
  assert.equal(s.indexed, 1)
  assert.equal(s.failed, 1)
  assert.deepEqual(s.byCoverage, { 'Submitted and indexed': 1, 'URL is unknown to Google': 2 })
})

test('searchSummary adds clicks and impressions over the rows', () => {
  assert.deepEqual(
    searchSummary([
      { keys: ['2026-11-27'], clicks: 0, impressions: 2 },
      { keys: ['2026-11-28'], clicks: 1, impressions: 3 },
    ]),
    { clicks: 1, impressions: 5 },
  )
  assert.deepEqual(searchSummary(undefined), { clicks: 0, impressions: 0 })
})

test('parseBingDate reads the .NET date with its UTC offset', () => {
  assert.equal(parseBingDate('/Date(1316156400000-0700)/'), '2011-09-16')
})

test('bingSummary keeps only the days inside the range', () => {
  const day = (iso: string, clicks: number, impressions: number) => ({
    Date: `/Date(${Date.parse(`${iso}T12:00:00Z`)}+0000)/`,
    Clicks: clicks,
    Impressions: impressions,
  })
  const d = [day('2026-11-26', 5, 50), day('2026-11-27', 1, 10), day('2026-12-03', 2, 20)]
  assert.deepEqual(bingSummary(d, { start: '2026-11-27', end: '2026-12-03' }), { clicks: 3, impressions: 30 })
})

test('reportRange is the seven full days before today', () => {
  // local wall-clock time, so the result is the same in every time zone
  assert.deepEqual(reportRange(new Date(2026, 11, 4, 9)), { start: '2026-11-27', end: '2026-12-03' })
  assert.deepEqual(reportRange(new Date(2026, 0, 2, 0, 30)), { start: '2025-12-26', end: '2026-01-01' })
})

test('goatcounterQuery covers whole days in the site time zone (Seoul), whatever zone this machine is in', () => {
  // GoatCounter reads bare dates as 00:00 UTC, so the last day stopped at 09:00 in Seoul: 11-27~12-03 gave 26 visits, not 28
  assert.equal(
    goatcounterQuery({ start: '2026-11-27', end: '2026-12-03' }),
    'start=2026-11-26T15:00:00Z&end=2026-12-03T14:59:59Z',
  )
  assert.equal(
    goatcounterQuery({ start: '2026-01-01', end: '2026-01-01' }),
    'start=2025-12-31T15:00:00Z&end=2026-01-01T14:59:59Z',
  )
})

test('isMain is true only when the script itself is run, and never throws without a script path', () => {
  const url = 'file:///repo/scripts/geo-report.mjs'
  assert.equal(isMain(url, '/repo/scripts/geo-report.mjs'), true)
  assert.equal(isMain(url, '/repo/tests/geo-report.test.ts'), false)
  // node -e "import('./scripts/geo-report.mjs')" has no process.argv[1]
  assert.equal(isMain(url, undefined), false)
})

test('judge compares each value with its target and leaves missing values unjudged', () => {
  const rows = judge({ indexed: 1, impressions: 120, aiVisits: null })
  assert.deepEqual(
    rows.map((r) => [r.key, r.met]),
    [
      ['indexed', false],
      ['impressions', true],
      ['aiVisits', null],
    ],
  )
  assert.equal(rows[0].target, TARGETS.indexed)
})

test('sitemapUrls lists every <loc> in a sitemap', () => {
  const xml = '<urlset><url><loc>https://a.test/x/</loc></url><url><loc>https://a.test/y.html</loc></url></urlset>'
  assert.deepEqual(sitemapUrls(xml), ['https://a.test/x/', 'https://a.test/y.html'])
})

test('missingSettings names the required settings that are not set', () => {
  assert.deepEqual(missingSettings({ GOATCOUNTER_TOKEN: 'x' }, () => false), ['GSC_KEY_FILE'])
  assert.deepEqual(missingSettings({}, () => true), ['GOATCOUNTER_TOKEN'])
  assert.deepEqual(missingSettings({ GOATCOUNTER_TOKEN: 'x' }, () => true), [])
})

test('serviceAccountJwt is an RS256 token Google can verify with the account key', () => {
  const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
  const pem = privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()
  const jwt = serviceAccountJwt({ client_email: 'bot@p.iam.gserviceaccount.com', private_key: pem }, 1_700_000_000)
  const [h, c, sig] = jwt.split('.')
  const claims = JSON.parse(Buffer.from(c, 'base64url').toString())
  assert.equal(JSON.parse(Buffer.from(h, 'base64url').toString()).alg, 'RS256')
  assert.equal(claims.iss, 'bot@p.iam.gserviceaccount.com')
  assert.equal(claims.scope, 'https://www.googleapis.com/auth/webmasters.readonly')
  assert.equal(claims.aud, 'https://oauth2.googleapis.com/token')
  assert.equal(claims.exp - claims.iat, 3600)
  const ok = createVerify('RSA-SHA256').update(`${h}.${c}`).verify(publicKey, Buffer.from(sig, 'base64url'))
  assert.equal(ok, true)
})

test('renderReport writes frontmatter, the range, every number and the target table', () => {
  const md = renderReport({
    date: '2026-12-04',
    range: { start: '2026-11-27', end: '2026-12-03' },
    referrals: referralSummary([{ name: 'chatgpt.com', count: 8 }], 27),
    index: indexSummary([{ verdict: 'PASS', coverageState: 'Submitted and indexed' }]),
    sitemapSize: 662,
    search: { clicks: 0, impressions: 3 },
    bing: null,
  })
  assert.match(md, /^---\ntype: report\nproject: hello-llm\n/)
  assert.match(md, /2026-11-27 ~ 2026-12-03/)
  assert.match(md, /\| AI 서비스 유입 \| 8회 \(전체 27회의 30%\) \|/)
  assert.match(md, /\| 구글 색인 \| 1쪽 \/ 사이트맵 662쪽 \|/)
  assert.match(md, /\| Bing 클릭·노출 \| 키 없음 \(BING_API_KEY\) \|/)
  assert.match(md, /\| 구글 색인 \| 1 \| 300 \| 미달 \|/)
})
