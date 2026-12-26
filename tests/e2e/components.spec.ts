import { expect, test } from '@playwright/test'

const CHAPTER_2 = 'guide/00-common/02-why-it-matters.html'

test('a quiz shows the result after a pick and can be retried', async ({ page }) => {
  await page.goto(CHAPTER_2)
  const quiz = page.locator('.qz').first()
  await expect(quiz.locator('.qz-explain')).toHaveCount(0)
  await quiz.locator('.qz-choices button').first().click()
  await expect(quiz.locator('.qz-explain')).toBeVisible()
  await expect(quiz.locator('.qz-choices button.right')).toHaveCount(1)
  await quiz.locator('.qz-retry').click()
  await expect(quiz.locator('.qz-explain')).toHaveCount(0)
  await expect(quiz.locator('.qz-choices button').first()).toBeEnabled()
})

test('marking a chapter as read survives a reload', async ({ page }) => {
  await page.goto(CHAPTER_2)
  const done = page.locator('.cd')
  await expect(done).not.toHaveClass(/done/)
  await done.locator('button').first().click()
  await expect(done).toHaveClass(/done/)
  await page.reload()
  await expect(page.locator('.cd')).toHaveClass(/done/)
})

test('the prompt builder fills a sample and switches format', async ({ page }) => {
  await page.goto('guide/00-common/07-structured-prompts.html')
  const builder = page.locator('.pb')
  await expect(builder.locator('.pb-copy')).toBeDisabled()
  await builder.locator('.pb-actions button').first().click()
  await expect(builder.locator('.pb-copy')).toBeEnabled()
  const output = builder.locator('.pb-output')
  await expect(output).toContainText('<')
  await builder.locator('.pb-modes button').nth(1).click()
  await expect(output).toContainText('##')
})

test('the exam starts and lists its questions', async ({ page }) => {
  await page.goto('guide/00-common/certificate.html')
  await page.locator('.ce-primary').click()
  await expect(page.locator('.ce-q').first()).toBeVisible()
  expect(await page.locator('.ce-q').count()).toBeGreaterThan(1)
})

test('translated pages carry the AI translation notice, Korean pages do not', async ({ page }) => {
  await page.goto(`en/${CHAPTER_2}`)
  await expect(page.locator('.translation-notice')).toBeVisible()
  await page.goto(CHAPTER_2)
  await expect(page.locator('.translation-notice')).toHaveCount(0)
})

test('the language menu on an untranslated page leads to that language, not a 404', async ({ page }) => {
  await page.goto('guide/23-claude-code-cli/04-first-session.html')
  await page.locator('.VPNavBarTranslations a[href*="/es/guide/"]').evaluate((a: HTMLElement) => a.click())
  await expect(page).toHaveURL(/\/es\/guide\/$/)
  await expect(page.locator('.NotFound')).toHaveCount(0)
})

test('the favicon loads', async ({ page, request }) => {
  await page.goto('')
  const href = await page.locator('link[rel="icon"]').getAttribute('href')
  expect(href).toBe('/hello-llm/favicon.svg')
  expect((await request.get(href!)).status()).toBe(200)
})

test('footnotes start folded, a footnote number opens them, and quotes show on request', async ({ page }) => {
  await page.goto('guide/10-claude/12-voice-mobile.html')
  const box = page.locator('details.footnotes-box')
  await expect(box).toHaveCount(1)
  await expect(box).not.toHaveAttribute('open', '')
  await page.locator('.footnote-ref a:visible').first().click()
  await expect(box).toHaveAttribute('open', '')
  await expect(page.locator('#fn1')).toBeVisible()
  const quote = box.locator('.fn-quote').first()
  await expect(quote).toBeHidden()
  await box.locator('.fn-quote-toggle').click()
  await expect(quote).toBeVisible()
})

test('going back from a footnote, or to a heading, opens the folded box it sits in', async ({ page }) => {
  await page.goto('guide/10-claude/12-voice-mobile.html')
  const hidden = page.locator('details.details:not([open]) .footnote-ref a').first()
  const id = await hidden.getAttribute('id')
  await expect(hidden).toBeHidden()
  await page.locator('.footnote-ref a:visible').first().click()
  await page.locator(`a.footnote-backref[href="#${id}"]`).click()
  await expect(page.locator(`[id="${id}"]`)).toBeVisible()
  await page.goto('guide/00-common/01-what-is-llm.html#' + encodeURIComponent('빈칸-문제를-수없이-풉니다'))
  await expect(page.locator('[id="빈칸-문제를-수없이-풉니다"]')).toBeInViewport()
})

test('opening a page at a footnote address shows that note (English page)', async ({ page }) => {
  await page.goto('en/guide/10-claude/12-voice-mobile.html#fn2')
  await expect(page.locator('details.footnotes-box')).toHaveAttribute('open', '')
  await expect(page.locator('#fn2')).toBeInViewport()
})

test('an old Claude chapter address forwards to the new chapter and keeps the section', async ({ page }) => {
  // chapter 7 was split on 2026-12-08: the connectors section now lives in chapter 8
  await page.goto('guide/10-claude/07-projects-tools.html#' + encodeURIComponent('커넥터-—-다른-앱과-연결하기'))
  await expect(page).toHaveURL(/10-claude\/08-connectors-skills(\.html)?#/)
  await expect(page.locator('h1')).toContainText('8장')
  // a single-target move keeps whatever anchor came with it
  await page.goto('en/guide/10-claude/12-expert.html')
  await expect(page).toHaveURL(/en\/guide\/10-claude\/14-expert(\.html)?$/)
  // without an anchor, a split chapter shows both new chapters
  await page.goto('guide/10-claude/08-cowork.html')
  await expect(page.locator('a[href="09-cowork.html"]')).toBeVisible()
  await expect(page.locator('a[href="10-cowork-browser-safety.html"]')).toBeVisible()
})
