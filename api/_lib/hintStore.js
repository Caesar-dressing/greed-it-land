import { del, list, put } from '@vercel/blob'

/**
 * 關卡照片提示的儲存層。
 * - 部署在 Vercel，或本機有 BLOB_READ_WRITE_TOKEN：存到 Vercel Blob（public 存取＋隨機檔名，
 *   網址只透過需登入的 /api/hints 提供）。
 * - 本機 npm run dev 且沒有 token：存在記憶體（重開 dev server 就清空），方便測試。
 *
 * 說明文字以 UTF-8 hex 編碼放在檔名中，不需要另外的資料庫：
 *   station-hints/<上傳毫秒>_<說明 hex>[-<隨機字尾>].<jpg|png|webp>
 */

export const HINT_PREFIX = 'station-hints/'
/** Vercel Functions 請求上限約 4.5 MB，前端會先壓縮到 1600px 以內 */
export const MAX_HINT_BYTES = 4 * 1024 * 1024
export const MAX_CAPTION_LENGTH = 30

/** @type {Record<string, string>} */
export const HINT_EXTENSIONS = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

const ID_PATTERN = /^station-hints\/(\d{1,15})_([0-9a-f]*)(?:-[A-Za-z0-9]+)?\.(?:jpg|png|webp)$/

/**
 * @typedef {Object} StationHint
 * @property {string} id 檔案路徑（刪除時使用）
 * @property {string} url 圖片網址
 * @property {string} caption
 * @property {string} uploadedAt ISO 時間
 */

/**
 * @param {string} id
 * @returns {boolean}
 */
export function isValidHintId(id) {
  return ID_PATTERN.test(id)
}

/**
 * @param {string} caption
 * @param {string} ext
 * @returns {string}
 */
function buildPathname(caption, ext) {
  const hex = Buffer.from(caption, 'utf8').toString('hex')
  return `${HINT_PREFIX}${Date.now()}_${hex}.${ext}`
}

/**
 * @param {string} pathname
 * @param {string} url
 * @returns {StationHint | null}
 */
function toHint(pathname, url) {
  const match = ID_PATTERN.exec(pathname)
  if (!match) return null
  const [, ms, hex] = match
  return {
    id: pathname,
    url,
    caption: hex ? Buffer.from(hex, 'hex').toString('utf8') : '',
    uploadedAt: new Date(Number(ms)).toISOString(),
  }
}

/**
 * @param {StationHint[]} hints
 * @returns {StationHint[]}
 */
function sortByUpload(hints) {
  return hints.sort((a, b) => a.uploadedAt.localeCompare(b.uploadedAt))
}

/**
 * @typedef {Object} HintStore
 * @property {() => Promise<StationHint[]>} list
 * @property {(bytes: Uint8Array, contentType: string, caption: string) => Promise<StationHint>} add
 * @property {(id: string) => Promise<void>} remove
 */

/** @type {HintStore} */
const blobStore = {
  async list() {
    /** @type {StationHint[]} */
    const hints = []
    /** @type {string | undefined} */
    let cursor
    do {
      const page = await list({ prefix: HINT_PREFIX, limit: 1000, cursor })
      for (const blob of page.blobs) {
        const hint = toHint(blob.pathname, blob.url)
        if (hint) hints.push(hint)
      }
      cursor = page.hasMore ? page.cursor : undefined
    } while (cursor)
    return sortByUpload(hints)
  },
  async add(bytes, contentType, caption) {
    const ext = HINT_EXTENSIONS[contentType] ?? 'jpg'
    const result = await put(buildPathname(caption, ext), Buffer.from(bytes), {
      access: 'public',
      addRandomSuffix: true,
      contentType,
    })
    const hint = toHint(result.pathname, result.url)
    if (!hint) throw new Error('unexpected blob pathname')
    return hint
  },
  async remove(id) {
    await del(id)
  },
}

/** @type {Map<string, StationHint>} */
const memory = new Map()
let memorySeq = 0

/** @type {HintStore} */
const memoryStore = {
  async list() {
    return sortByUpload([...memory.values()])
  },
  async add(bytes, contentType, caption) {
    const ext = HINT_EXTENSIONS[contentType] ?? 'jpg'
    memorySeq += 1
    const pathname = buildPathname(caption, ext).replace(`.${ext}`, `-dev${memorySeq}.${ext}`)
    const url = `data:${contentType};base64,${Buffer.from(bytes).toString('base64')}`
    const hint = toHint(pathname, url)
    if (!hint) throw new Error('unexpected memory pathname')
    memory.set(pathname, hint)
    return hint
  },
  async remove(id) {
    memory.delete(id)
  },
}

/** @returns {HintStore} */
export function getHintStore() {
  if (process.env.VERCEL === '1' || process.env.BLOB_READ_WRITE_TOKEN) return blobStore
  return memoryStore
}
