#!/usr/bin/env node
/**
 * 本機名單轉換：docs/members.csv → MEMBERS_JSON（貼進 Vercel Environment Variables）
 *
 * 用法：
 *   node scripts/csv-to-members-json.mjs                      # 輸出到 stdout
 *   node scripts/csv-to-members-json.mjs --input path/to.csv  # 指定 CSV
 *   node scripts/csv-to-members-json.mjs --write-env-local    # 寫入／更新 .env.local（已 gitignore）
 *
 * 輸出的 JSON 會把所有非 ASCII 字元轉成 \uXXXX，貼到任何終端機或剪貼簿都不會變亂碼，
 * JSON.parse 後內容完全相同。只會讀取：學號、姓名、身分、小隊、遊覽車、房號、烤肉組；
 * 「年級」與「備註」一律不輸出。統計資訊只印到 stderr，且不含任何姓名或學號。
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const args = process.argv.slice(2)
const inputIndex = args.indexOf('--input')
const inputPath = resolve(inputIndex >= 0 && args[inputIndex + 1] ? args[inputIndex + 1] : 'docs/members.csv')
const writeEnvLocal = args.includes('--write-env-local')

/** RFC 4180 CSV 解析（支援引號、跳脫引號、欄位內逗號與換行、CRLF/LF） */
function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let inQuotes = false
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i += 1
        } else {
          inQuotes = false
        }
      } else {
        field += ch
      }
    } else if (ch === '"') {
      inQuotes = true
    } else if (ch === ',') {
      row.push(field)
      field = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i += 1
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else {
      field += ch
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field)
    rows.push(row)
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ''))
}

function fail(message) {
  process.stderr.write(`[members] ${message}\n`)
  process.exit(1)
}

if (!existsSync(inputPath)) fail(`找不到 CSV：${inputPath}`)

const text = readFileSync(inputPath, 'utf8').replace(/^﻿/, '')
const [header, ...rows] = parseCsv(text)
if (!header) fail('CSV 是空的')

const columns = header.map((h) => h.trim())
const col = (name) => {
  const index = columns.indexOf(name)
  if (index === -1) fail(`CSV 缺少欄位：${name}`)
  return index
}
const idx = {
  studentId: col('學號'),
  name: col('姓名'),
  role: col('身分'),
  squad: col('小隊'),
  bus: col('遊覽車'),
  room: col('房號'),
  bbqGroup: col('烤肉組'),
}

const cell = (row, key) => (row[idx[key]] ?? '').trim()
const orNull = (value) => (value === '' ? null : value)

const members = {}
const leaders = {}
const roleCounts = {}
let skippedNoId = 0
let skippedBadId = 0
let duplicates = 0

for (const row of rows) {
  const studentId = cell(row, 'studentId')
  const role = cell(row, 'role')
  roleCounts[role || '(空白)'] = (roleCounts[role || '(空白)'] ?? 0) + 1

  const squadNumber = Number(cell(row, 'squad'))
  const squad = Number.isInteger(squadNumber) && squadNumber >= 1 && squadNumber <= 6 ? squadNumber : null
  const busRaw = cell(row, 'bus').toUpperCase()
  const bus = busRaw === 'A' || busRaw === 'B' ? busRaw : null
  const name = cell(row, 'name')

  if (role === '隊輔' && squad && name) {
    leaders[String(squad)] = [...(leaders[String(squad)] ?? []), name]
  }

  if (!studentId) {
    skippedNoId += 1
    continue
  }
  if (!/^\d{8}$/.test(studentId)) {
    skippedBadId += 1
    continue
  }
  if (members[studentId]) duplicates += 1

  members[studentId] = {
    name,
    role,
    squad,
    bus,
    room: orNull(cell(row, 'room')),
    bbqGroup: orNull(cell(row, 'bbqGroup')),
  }
}

const asciiJson = JSON.stringify({ leaders, members }).replace(
  /[\u007f-￿]/g,
  (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, '0')}`,
)

process.stderr.write(
  [
    `[members] 讀取 ${rows.length} 列，輸出 ${Object.keys(members).length} 位可登入成員`,
    `[members] 身分統計：${Object.entries(roleCounts)
      .map(([role, count]) => `${role} ${count}`)
      .join('、')}`,
    `[members] 各小隊隊輔人數：${Object.entries(leaders)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([squad, names]) => `${squad}小:${names.length}`)
      .join(' ')}`,
    skippedNoId ? `[members] 略過 ${skippedNoId} 列（沒有學號，無法登入）` : '',
    skippedBadId ? `[members] 略過 ${skippedBadId} 列（學號不是 8 位數字）` : '',
    duplicates ? `[members] 警告：${duplicates} 個學號重複，以最後一列為準` : '',
    `[members] MEMBERS_JSON 大小：${Buffer.byteLength(asciiJson)} bytes`,
  ]
    .filter(Boolean)
    .join('\n') + '\n',
)

if (writeEnvLocal) {
  const envPath = resolve('.env.local')
  const line = `MEMBERS_JSON='${asciiJson}'`
  const existing = existsSync(envPath) ? readFileSync(envPath, 'utf8') : ''
  const kept = existing.split(/\r?\n/).filter((l) => l !== '' && !l.startsWith('MEMBERS_JSON='))
  writeFileSync(envPath, [...kept, line, ''].join('\n'), 'utf8')
  process.stderr.write('[members] 已寫入 .env.local 的 MEMBERS_JSON（此檔已被 .gitignore 排除）\n')
} else {
  process.stdout.write(`${asciiJson}\n`)
}
