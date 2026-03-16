/**
 * TranspositionTool — Columnar Transposition cipher
 * Key-based column reordering. Used in Cicada 3301 and many historical ciphers.
 */
import { useState } from 'react'
import { BASE, COLOR } from '@/tokens.js'
import Label from '@/components/Label.jsx'

// ── Columnar transposition logic ──────────────────────────────────────────────

/** Returns column order from a keyword — 'CRYPTO' → [1,4,5,2,3,0] */
function keyToOrder(key) {
  const chars = key.toUpperCase().replace(/[^A-Z]/g,'').split('')
  if (!chars.length) return null
  const sorted = [...chars].sort()
  return chars.map(ch => {
    const idx = sorted.indexOf(ch)
    sorted[idx] = null   // consume so duplicates work
    return idx
  })
}

function colEncode(text, key, pad = 'X') {
  const order = keyToOrder(key)
  if (!order) return text
  const cols = order.length
  // pad text
  const padLen = cols - (text.length % cols)
  const padded = text + (padLen < cols ? pad.repeat(padLen) : '')
  const rows = Math.ceil(padded.length / cols)
  // build grid
  const grid = []
  for (let r = 0; r < rows; r++) grid.push(padded.slice(r*cols, (r+1)*cols).split(''))
  // read columns in sorted order
  const result = []
  const sorted = [...Array(cols).keys()].sort((a,b) => order[a]-order[b])
  for (const col of sorted) {
    for (const row of grid) result.push(row[col] || pad)
  }
  return result.join('')
}

function colDecode(text, key) {
  const order = keyToOrder(key)
  if (!order) return text
  const cols = order.length
  const rows = Math.ceil(text.length / cols)
  // rebuild grid columns in sorted key order
  const sorted = [...Array(cols).keys()].sort((a,b) => order[a]-order[b])
  const colLens = Array(cols).fill(rows)
  const grid = Array.from({length:rows}, () => new Array(cols).fill(''))
  let pos = 0
  for (const col of sorted) {
    for (let r = 0; r < colLens[col]; r++) {
      grid[r][col] = text[pos++] || ''
    }
  }
  return grid.map(r=>r.join('')).join('')
}

function buildGridVisual(text, key, pad='X') {
  const order = keyToOrder(key)
  if (!order || !text) return null
  const cols = order.length
  const padLen = cols - (text.length % cols)
  const padded = text + (padLen < cols ? pad.repeat(padLen) : '')
  const rows = Math.ceil(padded.length / cols)
  const grid = []
  for (let r = 0; r < rows; r++) grid.push(padded.slice(r*cols, (r+1)*cols).split(''))

  // sorted column order (output order)
  const colOrder = [...Array(cols).keys()].sort((a,b) => order[a]-order[b])
  return { grid, key: key.toUpperCase().replace(/[^A-Z]/g,'').split(''), order, colOrder, cols }
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function TranspositionTool() {
  const [input,  setInput]  = useState('')
  const [key,    setKey]    = useState('CICADA')
  const [pad,    setPad]    = useState('X')
  const [mode,   setMode]   = useState('encode')
  const [copied, setCopied] = useState(false)

  const output = mode === 'encode'
    ? colEncode(input.toUpperCase().replace(/\s+/g,''), key, pad||'X')
    : colDecode(input.toUpperCase().replace(/\s+/g,''), key)

  const visual = buildGridVisual(
    mode==='encode' ? input.toUpperCase().replace(/\s+/g,'') : output,
    key, pad||'X'
  )

  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),1200) }

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

      {/* Controls */}
      <div style={{ display:'flex', gap:10, flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ display:'flex', gap:6 }}>
          {['encode','decode'].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              ...BASE.btn,
              background:  mode===m ? 'rgba(58,140,90,.3)' : 'rgba(10,30,18,.4)',
              borderColor: mode===m ? COLOR.g2 : COLOR.border2,
              color:       mode===m ? COLOR.g5 : COLOR.dim,
            }}>
              {m === 'encode' ? 'Зашифровать' : 'Расшифровать'}
            </button>
          ))}
        </div>
        <div style={{ display:'flex', gap:8, alignItems:'center', flex:1, minWidth:200 }}>
          <Label>Ключ</Label>
          <input
            value={key}
            onChange={e => setKey(e.target.value.toUpperCase().replace(/[^A-Z]/g,''))}
            placeholder="CICADA"
            style={{ ...BASE.ta, minHeight:'unset', height:34, flex:1, fontSize:14, letterSpacing:2 }}
          />
        </div>
        <div style={{ display:'flex', gap:6, alignItems:'center' }}>
          <Label>Паддинг</Label>
          <input
            value={pad}
            maxLength={1}
            onChange={e => setPad(e.target.value.toUpperCase())}
            style={{ ...BASE.numInput, width:36 }}
          />
        </div>
      </div>

      {/* Grid visual */}
      {visual && (
        <div>
          <Label>Сетка шифрования</Label>
          <div style={{ overflowX:'auto', marginTop:8 }}>
            <table style={{ borderCollapse:'collapse', fontFamily:COLOR.mono, fontSize:12 }}>
              <thead>
                <tr>
                  {visual.key.map((ch,ci) => (
                    <td key={ci} style={{
                      padding:'4px 8px', textAlign:'center',
                      background: 'rgba(30,74,42,.6)',
                      border:`1px solid ${COLOR.g1}`,
                      color: COLOR.g4,
                      fontWeight:'bold', letterSpacing:2,
                      minWidth:28,
                    }}>
                      {ch}
                      <div style={{ fontSize:9, color:COLOR.g2, fontWeight:'normal' }}>
                        {visual.order[ci]}
                      </div>
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visual.grid.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((ch, ci) => (
                      <td key={ci} style={{
                        padding:'4px 8px', textAlign:'center',
                        border:`1px solid ${COLOR.border}`,
                        background:'rgba(10,30,18,.4)',
                        color: COLOR.g5,
                      }}>{ch}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  {visual.colOrder.map((col, oi) => (
                    <td key={oi} style={{
                      padding:'3px 8px', textAlign:'center',
                      background:'rgba(20,60,35,.4)',
                      border:`1px solid ${COLOR.border2}`,
                      color:COLOR.g2, fontSize:9,
                    }}>↑{oi+1}</td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* Input */}
      <div>
        <Label>Ввод</Label>
        <textarea style={{ ...BASE.ta, marginTop:6 }} value={input} onChange={e=>setInput(e.target.value)} placeholder="WEAREDISCOVEREDFLEEAATONCE" />
      </div>

      {/* Output */}
      <div>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
          <Label>Результат</Label>
          <button style={{ ...BASE.btn, marginLeft:'auto', fontSize:10 }} onClick={copy}>
            {copied ? 'Скопировано!' : '⎘ Копировать'}
          </button>
        </div>
        <div style={{ ...BASE.ta, minHeight:80, padding:'10px 12px', color:COLOR.g5, wordBreak:'break-all', whiteSpace:'pre-wrap' }}>
          {output || <span style={{ opacity:0.3 }}>—</span>}
        </div>
      </div>
    </div>
  )
}
