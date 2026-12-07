import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// The Taiwan word rules make-hant.py applies after OpenCC (docs/tools/i18n/tw-terms.json).
// Python and JavaScript read these lookarounds the same way; only group references differ (\1 vs $1).
const rules: [string, string][] = JSON.parse(readFileSync(new URL('../docs/tools/i18n/tw-terms.json', import.meta.url), 'utf-8'))
const tw = (s: string) => rules.reduce((t, [a, b]) => t.replace(new RegExp(a, 'gu'), b.replace(/\\(\d)/g, '$$$1')), s)

test('changes the mainland words in the senses the guide uses', () => {
  const cases: [string, string][] = [
    ['在終端裡輸入', '在終端機裡輸入'],
    ['安裝手機應用', '安裝手機應用程式'],
    ['手機應用在上方', '手機應用程式在上方'],
    ['讀不了那個應用了。', '讀不了那個應用程式了。'],
    ['開一個新會話', '開一個新工作階段'],
    ['「置頂會話」', '「置頂討論串」'],
    ['隱身會話不會保留', '隱身對話不會保留'],
    ['公開倉庫', '公開儲存庫'],
    ['程式碼評審', '程式碼審查'],
    ['期刊評審之前', '期刊同儕審查之前'],
    ['銀行賬戶、賬單、記賬、轉賬、賬本', '銀行帳戶、帳單、記帳、轉帳、帳本'],
    ['閱讀障礙友好', '閱讀障礙友善'],
    ['第8章 運營與改進', '第8章 營運與改進'],
    ['沒有在應用介面上練習', '沒有在應用程式畫面上練習'],
    ['開啟「應用 → 實用工具 → 終端」', '開啟「應用程式 → 工具程式 → 終端機」'],
  ]
  for (const [from, to] of cases) assert.equal(tw(from), to, from)
})

test('leaves other senses and already-Taiwan words alone', () => {
  const keep = [
    '終端機', '應用程式', '終端使用者', '終端裝置', '終端用戶',
    '應用場景', '實際應用', '應用範圍', '應用方式', '應用層', '應用領域',
    '把規則應用在這裡', '已應用', '應用了新設定', '應用這個設定', '應用該規則', '對應用戶', '廣泛應用',
    '應用到所有裝置', '會應用於這個聊天', '數學應用題', '每次自動應用',
    '英語會話', '日語會話', '會話練習', '開會話題',
    '評審委員', '評審團', '資料倉庫', '物流倉庫', '3 個倉庫的庫存資料',
    '讀取設定、應用了規則', '並且應用了新設定', '先儲存，並且應用在所有裝置上', '把規則寫好、應用在新對話裡',
    '其他應用了同樣規則的人', '在電腦應用了設定',
  ]
  for (const s of keep) assert.equal(tw(s), s, s)
})

test('running the rules twice changes nothing', () => {
  const s = '在終端裡用手機應用開新會話，把倉庫交給評審，記賬'
  assert.equal(tw(tw(s)), tw(s))
})
