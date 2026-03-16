/**
 * AudioTool — waveform + spectrogram viewer, LSB extractor for WAV
 * All processing is client-side via Web Audio API + Canvas.
 */
import { useState, useRef, useCallback, useEffect } from 'react'
import { DropZone } from '@/components/index.js'
import { BASE, COLOR } from '@/tokens.js'
import { t, getLang } from '@/i18n.js'

// ── Spectrogram ───────────────────────────────────────────────────────────────

function drawWaveform(canvas, pcm) {
  const W = canvas.width, H = canvas.height
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#050e08'
  ctx.fillRect(0, 0, W, H)

  const step = Math.ceil(pcm.length / W)
  ctx.strokeStyle = '#3a8c5a'
  ctx.lineWidth = 1
  ctx.beginPath()
  for (let x = 0; x < W; x++) {
    const start = x * step
    const end = Math.min(start + step, pcm.length)
    let min = 1, max = -1
    for (let i = start; i < end; i++) {
      const s = pcm[i]
      if (s < min) min = s
      if (s > max) max = s
    }
    const y1 = ((1 - max) / 2) * H
    const y2 = ((1 - min) / 2) * H
    if (x === 0) ctx.moveTo(x, y1)
    ctx.lineTo(x, y1)
    ctx.lineTo(x, y2)
  }
  ctx.stroke()
}

function drawSpectrogram(canvas, audioBuffer) {
  const W = canvas.width, H = canvas.height
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#050e08'
  ctx.fillRect(0, 0, W, H)

  const fftSize   = 2048

  // Manual STFT via raw PCM
  const pcm  = audioBuffer.getChannelData(0)
  const hop  = Math.floor(pcm.length / W)
  const freq = fftSize / 2
  const xStep = 2
  const yStep = 2

  const hannWindow = Float32Array.from({ length: fftSize }, (_, i) =>
    0.5 * (1 - Math.cos((2 * Math.PI * i) / (fftSize - 1))))

  for (let x = 0; x < W; x += xStep) {
    const start = x * hop
    const frame = new Float32Array(fftSize)
    for (let i = 0; i < fftSize; i++) {
      frame[i] = (pcm[start + i] ?? 0) * hannWindow[i]
    }
    // naive DFT magnitude (fast enough for display at this size)
    for (let k = 0; k < H; k += yStep) {
      const bin = Math.floor((H - 1 - k) / H * freq)
      let re = 0, im = 0
      const step = Math.max(1, Math.floor(fftSize / 256))
      for (let n = 0; n < fftSize; n += step) {
        const angle = -2 * Math.PI * bin * n / fftSize
        re += frame[n] * Math.cos(angle)
        im += frame[n] * Math.sin(angle)
      }
      const mag = Math.sqrt(re * re + im * im) / (fftSize / step)
      const db  = Math.max(0, Math.min(1, (20 * Math.log10(mag + 1e-9) + 80) / 80))
      // green palette
      const r = Math.floor(db * 20)
      const g = Math.floor(db * 180)
      const b = Math.floor(db * 50)
      ctx.fillStyle = `rgb(${r},${g},${b})`
      ctx.fillRect(x, k, xStep, yStep)
    }
  }
}

// ── LSB extract from WAV ──────────────────────────────────────────────────────

function extractWavLsb(arrayBuffer) {
  const MAX_SAMPLES = 4_000_000
  const MAX_OUTPUT = 4000
  const view = new DataView(arrayBuffer)
  // find 'data' chunk
  let offset = 12
  while (offset < view.byteLength - 8) {
    const id  = String.fromCharCode(view.getUint8(offset), view.getUint8(offset+1), view.getUint8(offset+2), view.getUint8(offset+3))
    const sz  = view.getUint32(offset + 4, true)
    if (id === 'data') {
      offset += 8
      const end = Math.min(offset + sz, view.byteLength - 1)
      let samples = 0
      let bitCount = 0
      let byteVal = 0
      let text = ''

      for (let i = offset; i < end; i += 2) {
        const bit = (view.getInt16(i, true) & 1)
        byteVal = (byteVal << 1) | bit
        bitCount++
        samples++

        if (bitCount < 8) continue

        const code = byteVal
        bitCount = 0
        byteVal = 0

        if (code === 0 && text.length > 0) break
        if (code >= 32 && code < 127) text += String.fromCharCode(code)
        else text += '·'

        if (text.length >= MAX_OUTPUT) {
          text += '…'
          break
        }
        if (samples >= MAX_SAMPLES) {
          text += '…'
          break
        }
      }

      return text.trim() || null
    }
    offset += 8 + sz
  }
  return null
}

// ── Component ─────────────────────────────────────────────────────────────────

const VIEWS = ['waveform', 'spectrogram', 'lsb']

export default function AudioTool() {
  const lang = getLang()
  const [file,    setFile]    = useState(null)
  const [meta,    setMeta]    = useState(null)
  const [lsbText, setLsbText] = useState('')
  const [lsbLoading, setLsbLoading] = useState(false)
  const [view,    setView]    = useState('waveform')
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const waveRef = useRef()
  const specRef = useRef()
  const bufRef  = useRef()   // AudioBuffer
  const rawRef  = useRef()   // ArrayBuffer (for LSB)

  const handleFile = useCallback(async (f) => {
    setFile(f); setError(''); setLsbText(''); setMeta(null); setLoading(true); setLsbLoading(false)
    try {
      const ab = await f.arrayBuffer()
      rawRef.current = ab
      const ac = new (window.AudioContext || window.webkitAudioContext)()
      const audioBuffer = await ac.decodeAudioData(ab.slice(0))
      bufRef.current = audioBuffer
      setMeta({
        duration:   audioBuffer.duration.toFixed(2),
        sampleRate: audioBuffer.sampleRate,
        channels:   audioBuffer.numberOfChannels,
      })
      ac.close()
    } catch (e) {
      setError('⚠ ' + (e.message || 'Не удалось декодировать аудио'))
    }
    setLoading(false)
  }, [])

  // Draw when view or bufRef changes
  useEffect(() => {
    if (!bufRef.current) return
    if (view === 'waveform' && waveRef.current) {
      waveRef.current.width  = 700
      waveRef.current.height = 150
      drawWaveform(waveRef.current, bufRef.current.getChannelData(0))
    }
    if (view === 'spectrogram' && specRef.current) {
      specRef.current.width  = 560
      specRef.current.height = 180
      drawSpectrogram(specRef.current, bufRef.current)
    }
  }, [view, meta])

  useEffect(() => {
    if (view !== 'lsb' || !rawRef.current || lsbText || lsbLoading) return

    setLsbLoading(true)
    const tid = setTimeout(() => {
      const lsb = extractWavLsb(rawRef.current)
      setLsbText(lsb || '(нет скрытого текста в LSB)')
      setLsbLoading(false)
    }, 0)

    return () => clearTimeout(tid)
  }, [view, lsbText, lsbLoading])

  const VIEW_LABELS = {
    waveform:    t('audio.waveform', lang),
    spectrogram: t('audio.spectrogram', lang),
    lsb:         t('audio.lsb', lang),
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <DropZone
        onFile={handleFile}
        file={file}
        accept="audio/*,.wav,.mp3,.ogg,.flac"
        inputId="audio-file"
        hint={t('audio.drop', lang)}
        compact
      />

      {loading && <div style={{ color: COLOR.g3, fontSize: 12, opacity: 0.7 }}>Обработка аудио…</div>}
      {error   && <div style={{ color: '#e07070', fontSize: 12, padding: '6px 10px', background: 'rgba(80,20,20,.3)', borderRadius: 4, border: '1px solid #5a2a2a' }}>{error}</div>}

      {meta && (
        <>
          {/* Meta info */}
          <div style={BASE.infoGrid}>
            {[
              [t('audio.duration', lang),    meta.duration + ' с'],
              [t('audio.sample_rate', lang), meta.sampleRate + ' Гц'],
              [t('audio.channels', lang),    meta.channels],
              ['Файл', (file.size / 1024).toFixed(1) + ' КБ'],
            ].map(([k, v]) => (
              <div key={k} style={BASE.infoCell}>
                <span style={{ color: COLOR.g1 }}>{k}</span>
                <span style={{ color: COLOR.g4 }}>{v}</span>
              </div>
            ))}
          </div>

          {/* Tab bar */}
          <div style={{ display: 'flex', gap: 6, borderBottom: `1px solid ${COLOR.border}`, paddingBottom: 8 }}>
            {VIEWS.map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                ...BASE.btn,
                background:  view === v ? 'rgba(58,140,90,.3)' : 'transparent',
                borderColor: view === v ? COLOR.g2 : COLOR.border2,
                color:       view === v ? COLOR.g5 : COLOR.dim,
              }}>
                {VIEW_LABELS[v]}
              </button>
            ))}
          </div>

          {/* Waveform */}
          {view === 'waveform' && (
            <div style={{ overflow: 'auto', border: `1px solid ${COLOR.border}`, borderRadius: 4, padding: 8, background: '#050e08' }}>
              <canvas ref={waveRef} style={{ display: 'block', maxWidth: '100%' }} />
            </div>
          )}

          {/* Spectrogram */}
          {view === 'spectrogram' && (
            <div>
              <div style={{ fontSize: 10, opacity: 0.35, marginBottom: 6 }}>
                Частота (Гц) по вертикали · Время по горизонтали — скрытые слова иногда видны как яркие полосы
              </div>
              <div style={{ overflow: 'auto', border: `1px solid ${COLOR.border}`, borderRadius: 4, padding: 8, background: '#050e08' }}>
                <canvas ref={specRef} style={{ display: 'block', maxWidth: '100%' }} />
              </div>
            </div>
          )}

          {/* LSB */}
          {view === 'lsb' && (
            <div>
              <div style={{ fontSize: 10, opacity: 0.35, marginBottom: 8 }}>
                Извлечение LSB только из WAV (16-бит PCM). MP3/OGG не поддерживаются.
              </div>
              <div style={{
                background: 'rgba(10,30,18,.6)', border: `1px solid ${COLOR.border2}`,
                borderRadius: 4, padding: '10px 14px', color: COLOR.g5,
                fontFamily: COLOR.mono, fontSize: 13, wordBreak: 'break-all',
                maxHeight: 160, overflowY: 'auto', whiteSpace: 'pre-wrap',
              }}>
                {lsbLoading ? 'Анализ LSB…' : (lsbText || '—')}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
