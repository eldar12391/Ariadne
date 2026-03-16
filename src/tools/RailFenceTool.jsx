/**
 * RailFenceTool — Rail Fence (Zigzag) transposition cipher
 * Used in multiple Cicada 3301 challenges and common in CTF competitions.
 */
import { useState } from 'react'
import { TwoPane } from '@/components/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'

// ── Rail Fence logic ──────────────────────────────────────────────────────────

function railFenceEncode(text, rails) {
  if (rails < 2) return text
  const fence = Array.from({ length: rails }, () => [])
  let rail = 0, dir = 1

  for (const ch of text) {
    fence[rail].push(ch)
    if (rail === 0) dir = 1
    else if (rail === rails - 1) dir = -1
    rail += dir
  }
  return fence.map(r => r.join('')).join('')
}

function railFenceDecode(text, rails) {
  if (rails < 2) return text
  const n = text.length
  const pattern = new Array(n)
  let rail = 0, dir = 1

  // Record which rail each position belongs to
  for (let i = 0; i < n; i++) {
    pattern[i] = rail
    if (rail === 0) dir = 1
    else if (rail === rails - 1) dir = -1
    rail += dir
  }

  // Split indices by rail
  const indices = Array.from({ length: rails }, () => [])
  for (let i = 0; i < n; i++) indices[pattern[i]].push(i)

  // Fill in characters
  const result = new Array(n)
  let pos = 0
  for (const railIndices of indices) {
    for (const idx of railIndices) {
      result[idx] = text[pos++]
    }
  }
  return result.join('')
}

function buildVisual(text, rails) {
  if (rails < 2 || !text) return []
  const rows = Array.from({ length: rails }, () => Array(text.length).fill(' '))
  let rail = 0, dir = 1
  for (let i = 0; i < text.length; i++) {
    rows[rail][i] = text[i]
    if (rail === 0) dir = 1
    else if (rail === rails - 1) dir = -1
    rail += dir
  }
  return rows
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function RailFenceTool() {
  const [input,  setInput]  = useState('')
  const [rails,  setRails]  = useState(3)
  const [mode,   setMode]   = useState('encode')

  const output = mode === 'encode'
    ? railFenceEncode(input, rails)
    : railFenceDecode(input, rails)

  const visual = mode === 'encode' ? buildVisual(input, rails) : buildVisual(output, rails)

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

      {/* Controls */}
      <div style={{ display:'flex', gap:10, alignItems:'center', flexWrap:'wrap' }}>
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
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <Label>Рельсов</Label>
          <input
            type="number" min={2} max={20} value={rails}
            onChange={e => setRails(Math.max(2, Math.min(20, Number(e.target.value))))}
            style={{ ...BASE.numInput, width:52 }}
          />
        </div>
      </div>

      {/* Visual fence */}
      {input && visual.length > 0 && (
        <div>
          <Label>Визуализация «заграждения»</Label>
          <div style={{ overflowX:'auto', marginTop:8, padding:'10px 12px', background:'rgba(10,30,18,.5)', border:`1px solid ${COLOR.border}`, borderRadius:4 }}>
            {visual.map((row, ri) => (
              <div key={ri} style={{ fontFamily:COLOR.mono, fontSize:12, lineHeight:1.8, whiteSpace:'pre', color: ri===0 ? COLOR.g5 : ri===rails-1 ? COLOR.g4 : COLOR.g3 }}>
                {row.map((ch, ci) => (
                  <span key={ci} style={{
                    display:'inline-block', width:14, textAlign:'center',
                    color: ch !== ' ' ? (ri===0 ? COLOR.g5 : ri===visual.length-1 ? COLOR.g4 : COLOR.g3) : 'transparent',
                    background: ch !== ' ' ? 'rgba(40,100,60,.2)' : 'transparent',
                    borderRadius:2,
                  }}>{ch}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Brute force */}
      {mode === 'decode' && input && (
        <div>
          <Label>Брутфорс (все варианты рельсов 2–12)</Label>
          <div style={{ display:'flex', flexDirection:'column', gap:3, marginTop:8, maxHeight:220, overflowY:'auto' }}>
            {Array.from({length:11},(_,i)=>i+2).map(r => (
              <div key={r} style={BASE.row}>
                <span style={{ color:COLOR.g2, minWidth:20, fontSize:11 }}>{r}</span>
                <span style={{ fontFamily:COLOR.mono, fontSize:12, color:COLOR.g5, flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                  {railFenceDecode(input, r)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* I/O */}
      <TwoPane
        input={input} setInput={setInput}
        output={output}
        placeholder="WEAREDISCOVEREDRUNATONCE"
        onSwap={() => { setInput(output); setMode(m => m==='encode'?'decode':'encode') }}
      />
    </div>
  )
}
