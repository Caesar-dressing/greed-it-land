/** 上傳前在手機端把照片縮到長邊 1600px 的 JPEG（同時去除拍攝位置等 EXIF 資訊、轉換 iPhone HEIC） */
const MAX_EDGE = 1600
const JPEG_QUALITY = 0.82

export class ImageReadError extends Error {}

interface DecodedImage {
  source: CanvasImageSource
  width: number
  height: number
  release: () => void
}

async function decode(file: File): Promise<DecodedImage> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
    return { source: bitmap, width: bitmap.width, height: bitmap.height, release: () => bitmap.close() }
  } catch {
    // 舊版瀏覽器改用 <img> 解碼（瀏覽器會自動套用 EXIF 方向）
  }
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    return {
      source: image,
      width: image.naturalWidth,
      height: image.naturalHeight,
      release: () => URL.revokeObjectURL(url),
    }
  } catch {
    URL.revokeObjectURL(url)
    throw new ImageReadError('cannot decode image')
  }
}

export async function compressImage(file: File): Promise<Blob> {
  const { source, width, height, release } = await decode(file)
  try {
    if (width === 0 || height === 0) throw new ImageReadError('empty image')
    const scale = Math.min(1, MAX_EDGE / Math.max(width, height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(width * scale))
    canvas.height = Math.max(1, Math.round(height * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new ImageReadError('no canvas context')
    // PNG 透明區域轉成白底
    context.fillStyle = '#ffffff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(source, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY))
    if (!blob) throw new ImageReadError('encode failed')
    return blob
  } finally {
    release()
  }
}
