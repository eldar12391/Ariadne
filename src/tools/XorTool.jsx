/**
 * XorTool — XOR cipher / XOR hex analysis
 * Extremely common in CTF/ARG puzzles. Cicada used XOR for some puzzle layers.
 */
import { useState } from 'react'
import { BASE, COLOR } from '@/tokens.js'
import Label from '@/components/Label.jsx'

// ── XOR logic ─────────────────────────────────────────────────────────────────

function xorBytes(dataBytes, keyBytes) {
  return dataBytes.map((b, i) => b ^ keyBytes[i % keyBytes.length])
}

function hexToBytes(hex) {
  const clean = hex.replace(/\s+/g,'').replace(/^0x/i,'')
  if (clean.length % 2 !== 0) return null
  const bytes = []
  for (let i = 0; i < clean.length; i += 2) {
    const b = parseInt(clean.slice(i, i+2), 16)
    if (isNaN(b)) return null
    bytes.push(b)
  }
  return bytes
}

function bytesToHex(bytes) {
  return bytes.map(b => b.toString(16).padStart(2,'0')).join(' ')
}

function bytesToAscii(bytes) {
  return bytes.map(b => (b >= 32 && b < 127) ? String.fromCharCode(b) : '.').join('')
}

function stringToBytes(str) {
  return Array.from(new TextEncoder().encode(str))
}

function guessKey(dataBytes) {
  // Try single-byte XOR brute force — score by printable ASCII ratio
  const results = []
  for (let k = 0; k < 256; k++) {
    const xored = dataBytes.map(b => b ^ k)
    const printable = xored.filter(b => b >= 32 && b < 127).length
    const score = printable / xored.length
    results.push({ key: k, score, text: bytesToAscii(xored) })
  }
  results.sort((a,b) => b.score - a.score)
  return results.slice(0, 8)
}

// ── Component ─────────────────────────────────────────────────────────────────

const INPUT_MODES = ['text', 'hex']
const KEY_MODES   = ['text', 'hex', 'single-byte brute']

export default function XorTool() {
  const [input,     setInput]     = useState('')
  const [key,       setKey]       = useState('')
  const [inputMode, setInputMode] = useState('text')
  const [keyMode,   setKeyMode]   = useState('text')
  const [copied,    setCopied]    = useState(false)

  // Parse input bytes
  let dataBytes = null
  let parseError = ''
  if (inputMode === 'hex') {
    dataBytes = hexToBytes(input)
    if (input.trim() && !dataBytes) parseError = '⚠ Неверный hex'
  } else {
    dataBytes = stringToBytes(input)
  }

  // Parse key bytes
  let keyBytes = null
  if (keyMode === 'text')       keyBytes = key ? stringToBytes(key) : null
  else if (keyMode === 'hex')   keyBytes = key ? hexToBytes(key) : null

  // Output
  let outputBytes = null
  let brute = null

  if (keyMode === 'single-byte brute' && dataBytes?.length) {
    brute = guessKey(dataBytes)
  } else if (dataBytes?.length && keyBytes?.length) {
    outputBytes = xorBytes(dataBytes, keyBytes)
  }

  const outputHex   = outputBytes ? bytesToHex(outputBytes) : ''
  const outputAscii = outputBytes ? bytesToAscii(outputBytes) : ''

  const copy = (str) => { navigator.clipboard.writeText(str); setCopied(true); setTimeout(()=>setCopied(false),1200) }

  const tabBtn = (active, label, onClick) => (
    <button onClick={onClick} style={{
      ...BASE.btn, fontSize:10, padding:'4px 10px',
      background:  active ? 'rgba(58,140,90,.3)' : 'transparent',
      borderColor: active ? COLOR.g2 : COLOR.border2,
      color:       active ? COLOR.g5 : COLOR.dim,
    }}>{label}</button>
  )

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

      {/* Input */}
      <div>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
          <Label>Данные</Label>
          <div style={{ display:'flex', gap:4 }}>
            {INPUT_MODES.map(m => tabBtn(inputMode===m, m.toUpperCase(), ()=>setInputMode(m)))}
          </div>
        </div>
        <textarea
          style={{ ...BASE.ta, fontFamily: inputMode==='hex' ? COLOR.mono : 'inherit' }}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={inputMode==='hex' ? 'de ad be ef  или  deadbeef' : 'Текст для XOR…'}
        />
        {parseError && <div style={{ color:'#e07070', fontSize:11, marginTop:4 }}>{parseError}</div>}
      </div>

      {/* Key */}
      <div>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
          <Label>Ключ</Label>
          <div style={{ display:'flex', gap:4 }}>
            {KEY_MODES.map(m => tabBtn(keyMode===m, m === 'single-byte brute' ? 'Брутфорс' : m.toUpperCase(), ()=>setKeyMode(m)))}
          </div>
        </div>
        {keyMode !== 'single-byte brute' && (
          <input
            style={{ ...BASE.ta, minHeight:'unset', height:36, fontSize:13 }}
            value={key}
            onChange={e => setKey(e.target.value)}
            placeholder={keyMode==='hex' ? 'ff a3 4b…' : 'СЕКРЕТНЫЙ КЛЮЧ'}
          />
        )}
      </div>

      {/* Normal output */}
      {outputBytes && (
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <Label>Результат</Label>
            <button style={{ ...BASE.btn, marginLeft:'auto', fontSize:10 }} onClick={()=>copy(outputHex)}>
              {copied ? 'Скопировано!' : '⎘ Hex'}
            </button>
            <button style={{ ...BASE.btn, fontSize:10 }} onClick={()=>copy(outputAscii)}>⎘ ASCII</button>
          </div>
          <div style={{ ...BASE.ta, minHeight:60, padding:'8px 12px', color:COLOR.g5, wordBreak:'break-all', whiteSpace:'pre-wrap' }}>
            {outputHex}
          </div>
          <div style={{ ...BASE.ta, minHeight:36, padding:'8px 12px', color:COLOR.g4, wordBreak:'break-all', fontSize:13 }}>
            <span style={{ opacity:0.4, fontSize:10, marginRight:8 }}>ASCII:</span>{outputAscii}
          </div>
          <div style={{ fontSize:10, opacity:0.35 }}>
            {outputBytes.length} байт · {outputBytes.filter(b=>b>=32&&b<127).length} печатаемых
          </div>
        </div>
      )}

      {/* Brute force table */}
      {brute && (
        <div>
          <Label>Брутфорс (однобайтовый ключ) — топ совпадений</Label>
          <div style={{ display:'flex', flexDirection:'column', gap:4, marginTop:8, maxHeight:400, overflowY:'auto' }}>
            {brute.map(({ key: k, score, text }) => (
              <div key={k} style={{
                ...BASE.row,
                background: score > 0.9 ? 'rgba(40,100,60,.25)' : 'rgba(10,30,18,.5)',
                borderColor: score > 0.9 ? COLOR.g1 : COLOR.border,
              }}>
                <span style={{ color:COLOR.g2, fontFamily:COLOR.mono, minWidth:32, fontSize:11 }}>
                  0x{k.toString(16).padStart(2,'0')}
                </span>
                <span style={{ color:COLOR.g1, fontSize:10, minWidth:36 }}>
                  {(score*100).toFixed(0)}%
                </span>
                <span style={{ fontFamily:COLOR.mono, fontSize:12, color:COLOR.g5, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', flex:1 }}>
                  {text.slice(0,80)}
                </span>
                <button style={{ ...BASE.btn, fontSize:9, padding:'3px 8px', flexShrink:0 }}
                  onClick={()=>copy(text)}>⎘</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {!dataBytes?.length && !input && (
        <div style={{ fontSize:10, opacity:0.3, lineHeight:1.7 }}>
          XOR — побитовое исключающее ИЛИ. Если A XOR K = B, то B XOR K = A.<br/>
          Применяется в потоковых шифрах, OTP, анализе прошивок и CTF задачах.
        </div>
      )}
    </div>
  )
}
