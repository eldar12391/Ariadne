import { useState, useRef, useCallback, useEffect } from 'react'
import { splitChannels, applyFilter, FILTERS, extractLSBText } from '@/lib/index.js'
import { DropZone } from '@/components/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'

// ── helpers ───────────────────────────────────────────────────────────────────

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width; canvas.height = img.height
      canvas.getContext('2d').drawImage(img, 0, 0)
      const imageData = canvas.getContext('2d').getImageData(0, 0, img.width, img.height)
      URL.revokeObjectURL(url)
      resolve({ imageData, width: img.width, height: img.height })
    }
    img.onerror = reject
    img.src = url
  })
}

const LSB_ORDERS = ['rgb','rbg','grb','gbr','brg','bgr','r','g','b']

// ── component ─────────────────────────────────────────────────────────────────

export default function StegTool() {
  const [file,     setFile]     = useState(null)
  const [meta,     setMeta]     = useState(null)     // { width, height }
  const [channels, setChannels] = useState(null)
  const [origData, setOrigData] = useState(null)
  const [filter,   setFilter]   = useState('original')
  const [lsbText,  setLsbText]  = useState('')
  const [lsbOrder, setLsbOrder] = useState('rgb')
  const [zoom,     setZoom]     = useState(1)
  const canvasRef = useRef()

  // redraw whenever filter or image data changes
  useEffect(() => {
    if (!channels || !meta || !origData || !canvasRef.current) return
    const cv = canvasRef.current
    cv.width  = meta.width
    cv.height = meta.height
    cv.getContext('2d').putImageData(
      applyFilter(filter, channels, meta.width, meta.height, origData),
      0, 0
    )
  }, [filter, channels, meta, origData])

  const handleFile = useCallback(async (f) => {
    setFile(f); setFilter('original'); setLsbText('')
    try {
      const { imageData, width, height } = await loadImageFromFile(f)
      const ch = splitChannels(imageData.data)
      setChannels(ch)
      setMeta({ width, height })
      setOrigData(imageData)
      setLsbText(extractLSBText(ch, 'rgb') || '(no printable LSB text found)')
    } catch { setLsbText('⚠ Could not process image') }
  }, [])

  const reExtract = () => {
    if (!channels) return
    setLsbText(extractLSBText(channels, lsbOrder) || '(nothing found)')
  }

  const saveCanvas = () => {
    if (!canvasRef.current) return
    const a = document.createElement('a')
    a.download = `ariadne_${filter}.png`
    a.href = canvasRef.current.toDataURL()
    a.click()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <DropZone
        onFile={handleFile}
        file={file}
        accept="image/*"
        inputId="steg-file"
        hint="Drop image here — PNG / BMP / JPG"
        compact
      />

      {meta && (
        <>
          {/* Metadata */}
          <div style={BASE.infoGrid}>
            {[
              ['Width',  meta.width + 'px'],
              ['Height', meta.height + 'px'],
              ['Pixels', (meta.width * meta.height).toLocaleString()],
              ['File',   (file.size / 1024).toFixed(1) + ' KB'],
            ].map(([k, v]) => (
              <div key={k} style={BASE.infoCell}>
                <span style={{ color: COLOR.g1, letterSpacing: 1 }}>{k}</span>
                <span style={{ color: COLOR.g4 }}>{v}</span>
              </div>
            ))}
          </div>

          {/* Filter palette */}
          <div>
            <Label>Colour / bit filters ({FILTERS.length})</Label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 8 }}>
              {FILTERS.map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  style={{
                    ...BASE.btn,
                    background:  filter === f.id ? 'rgba(58,140,90,.35)' : 'rgba(20,60,35,.3)',
                    borderColor: filter === f.id ? COLOR.g2 : COLOR.border2,
                    color:       filter === f.id ? COLOR.g5 : COLOR.dim,
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Canvas preview */}
          <div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
              <Label>Preview — {FILTERS.find(f => f.id === filter)?.label}</Label>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, alignItems: 'center' }}>
                <Label>Zoom</Label>
                <input type="range" min={0.1} max={8} step={0.1} value={zoom}
                  onChange={e => setZoom(Number(e.target.value))}
                  style={{ width: 80, accentColor: COLOR.g2 }} />
                <span style={{ fontSize: 10, opacity: 0.5 }}>{zoom.toFixed(1)}×</span>
                <button style={BASE.btn} onClick={saveCanvas}>↓ Save</button>
              </div>
            </div>
            <div style={{ overflow: 'auto', border: `1px solid ${COLOR.border}`, borderRadius: 4, background: 'rgba(10,30,18,.4)', padding: 8, maxHeight: 360 }}>
              <canvas ref={canvasRef} style={{ imageRendering: 'pixelated', transformOrigin: 'top left', transform: `scale(${zoom})`, display: 'block' }} />
            </div>
          </div>

          {/* LSB extract */}
          <div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
              <Label>LSB text extract</Label>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, alignItems: 'center' }}>
                <Label>Channel order</Label>
                <select value={lsbOrder} onChange={e => setLsbOrder(e.target.value)} style={BASE.select}>
                  {LSB_ORDERS.map(o => <option key={o} value={o}>{o.toUpperCase()}</option>)}
                </select>
                <button style={BASE.btn} onClick={reExtract}>Re-extract</button>
              </div>
            </div>
            <div style={{ background: 'rgba(10,30,18,.6)', border: `1px solid ${COLOR.border2}`, borderRadius: 4, padding: '10px 14px', color: COLOR.g5, fontFamily: COLOR.mono, fontSize: 13, wordBreak: 'break-all', maxHeight: 120, overflowY: 'auto', whiteSpace: 'pre-wrap' }}>
              {lsbText || '—'}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
