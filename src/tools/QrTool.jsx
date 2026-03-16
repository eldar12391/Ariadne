import { useState, useCallback } from 'react'
import { DropZone } from '@/components/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'

async function loadBitmap(file) {
  const bitmap = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  canvas.width = bitmap.width
  canvas.height = bitmap.height
  const ctx = canvas.getContext('2d')
  ctx.drawImage(bitmap, 0, 0)
  bitmap.close?.()
  return canvas
}

async function decodeQr(file) {
  if (typeof window.BarcodeDetector === 'undefined') {
    return { error: 'BarcodeDetector API недоступен в этом браузере.' }
  }

  try {
    const detector = new window.BarcodeDetector({ formats: ['qr_code'] })
    const source = await loadBitmap(file)
    const result = await detector.detect(source)

    if (!result.length) {
      return { error: 'QR-код не найден. Попробуйте более контрастное изображение.' }
    }

    return { value: result[0].rawValue || '(пустое значение)' }
  } catch (err) {
    return { error: 'Ошибка декодирования: ' + (err?.message || 'unknown error') }
  }
}

export default function QrTool() {
  const [file, setFile] = useState(null)
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleFile = useCallback(async (f) => {
    setFile(f)
    setLoading(true)
    setError('')
    setValue('')

    const decoded = await decodeQr(f)
    if (decoded.error) setError(decoded.error)
    else setValue(decoded.value)

    setLoading(false)
  }, [])

  const copy = async () => {
    if (!value) return
    await navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <DropZone
        onFile={handleFile}
        file={file}
        accept="image/*"
        inputId="qr-file"
        hint="Drop image with QR code (PNG/JPG/WebP)"
        compact
      />

      {loading && (
        <div style={{ color: COLOR.g3, fontSize: 13, opacity: 0.8 }}>
          Распознаем QR-код...
        </div>
      )}

      {error && (
        <div style={{ color: '#e07070', fontSize: 13, padding: '8px 12px', background: 'rgba(80,20,20,.3)', borderRadius: 4, border: '1px solid #5a2a2a' }}>
          {error}
        </div>
      )}

      {value && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Label>Decoded text</Label>
            <button style={{ ...BASE.btn, marginLeft: 'auto' }} onClick={copy}>
              {copied ? 'Copied!' : '⎘ Copy'}
            </button>
          </div>
          <div style={{ ...BASE.ta, minHeight: 70, padding: '10px 12px', color: COLOR.g5, wordBreak: 'break-all', whiteSpace: 'pre-wrap' }}>
            {value}
          </div>
        </>
      )}

      <div style={{ fontSize: 12, opacity: 0.45, lineHeight: 1.6 }}>
        Если QR не читается: увеличь резкость изображения, убери сильный шум и попробуй кадр с меньшим углом.
      </div>
    </div>
  )
}
