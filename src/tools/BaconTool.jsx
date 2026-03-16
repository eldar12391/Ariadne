/**
 * BaconTool — Francis Bacon's bilateral cipher (A/B or 0/1)
 * Each letter → 5-char binary string. Classic steganography technique.
 */
import { useState } from 'react'
import { TwoPane } from '@/components/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'
import { t, getLang } from '@/i18n.js'

// ── Bacon tables ──────────────────────────────────────────────────────────────

// 24-letter variant (I=J, U=V) — original Bacon
const BACON_24 = 'ABCDEFGHIKLMNOPQRSTUWXYZ'
// 26-letter modern variant
const BACON_26 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function encode24(text, chars) {
  const [a, b] = chars
  return text.toUpperCase().replace(/[^A-Z]/g, '').split('').map(ch => {
    const idx = ch === 'J' ? BACON_24.indexOf('I') : ch === 'V' ? BACON_24.indexOf('U') : BACON_24.indexOf(ch)
    if (idx === -1) return '?????'
    return idx.toString(2).padStart(5, '0').replace(/0/g, a).replace(/1/g, b)
  }).join(' ')
}

function encode26(text, chars) {
  const [a, b] = chars
  return text.toUpperCase().replace(/[^A-Z]/g, '').split('').map(ch => {
    const idx = BACON_26.indexOf(ch)
    if (idx === -1) return '?????'
    return idx.toString(2).padStart(5, '0').replace(/0/g, a).replace(/1/g, b)
  }).join(' ')
}

function decode24(text, chars) {
  const [a, b] = chars
  const norm = text.toUpperCase()
    .replace(/\s+/g, '')
    .replace(new RegExp(a, 'g'), '0')
    .replace(new RegExp(b, 'g'), '1')
  const groups = norm.match(/.{5}/g) || []
  return groups.map(g => {
    const idx = parseInt(g, 2)
    return BACON_24[idx] || '?'
  }).join('')
}

function decode26(text, chars) {
  const [a, b] = chars
  const norm = text.toUpperCase()
    .replace(/\s+/g, '')
    .replace(new RegExp(a, 'g'), '0')
    .replace(new RegExp(b, 'g'), '1')
  const groups = norm.match(/.{5}/g) || []
  return groups.map(g => {
    const idx = parseInt(g, 2)
    return BACON_26[idx] || '?'
  }).join('')
}

// ── Component ─────────────────────────────────────────────────────────────────

const CHAR_PRESETS = [
  { label: 'A / B',  chars: ['A','B'] },
  { label: '0 / 1',  chars: ['0','1'] },
  { label: 'a / b',  chars: ['a','b'] },
  { label: '. / -',  chars: ['.', '-'] },
]

export default function BaconTool() {
  const lang = getLang()
  const [input,   setInput]   = useState('')
  const [mode,    setMode]    = useState('encode')
  const [variant, setVariant] = useState('24')
  const [preset,  setPreset]  = useState(0)
  const [copied,  setCopied]  = useState(false)

  const chars   = CHAR_PRESETS[preset].chars
  const encodeFn = variant === '24' ? encode24 : encode26
  const decodeFn = variant === '24' ? decode24 : decode26

  const output = (() => {
    try {
      return mode === 'encode' ? encodeFn(input, chars) : decodeFn(input, chars)
    } catch(e) { return '⚠ ' + e.message }
  })()

  const copy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true); setTimeout(() => setCopied(false), 1200)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Controls */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Mode */}
        <div style={{ display: 'flex', gap: 6 }}>
          {['encode','decode'].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              ...BASE.modeBtn,
              background:  mode === m ? 'rgba(58,140,90,.3)' : 'rgba(10,30,18,.5)',
              borderColor: mode === m ? COLOR.g2 : COLOR.border2,
              color:       mode === m ? COLOR.g5 : COLOR.dim,
            }}>
              {m === 'encode' ? t('ui.encode', lang) : t('ui.decode', lang)}
            </button>
          ))}
        </div>

        {/* Variant */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <Label>Вариант</Label>
          <select value={variant} onChange={e => setVariant(e.target.value)} style={BASE.select}>
            <option value="24">24-буквенный (I=J, U=V)</option>
            <option value="26">26-буквенный (современный)</option>
          </select>
        </div>

        {/* Char preset */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <Label>Символы</Label>
          <select value={preset} onChange={e => setPreset(Number(e.target.value))} style={BASE.select}>
            {CHAR_PRESETS.map((p, i) => <option key={i} value={i}>{p.label}</option>)}
          </select>
        </div>
      </div>

      <div style={{ fontSize: 10, opacity: 0.35 }}>{t('bacon.hint', lang)}</div>

      {/* Alphabet reference table */}
      <div>
        <Label>Таблица Бэкона ({variant}-буквенная)</Label>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: 3, marginTop: 8,
        }}>
          {(variant === '24' ? BACON_24 : BACON_26).split('').map((ch, i) => {
            const code = i.toString(2).padStart(5, '0')
              .replace(/0/g, chars[0]).replace(/1/g, chars[1])
            return (
              <div key={ch} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '4px 6px',
                background: 'rgba(10,30,18,.5)',
                border: `1px solid ${COLOR.border}`,
                borderRadius: 3, fontSize: 10,
              }}>
                <span style={{ color: COLOR.g3 }}>{ch}</span>
                <span style={{ color: COLOR.g5, fontFamily: COLOR.mono, letterSpacing: 0 }}>{code}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Input / Output */}
      <TwoPane
        left={<>
          <Label>{t('ui.input', lang)}</Label>
          <textarea
            style={{ ...BASE.ta, marginTop: 6 }}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={mode === 'encode' ? 'HELLO' : 'AABBA AABBB…'}
          />
        </>}
        right={<>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
            <Label>{t('ui.output', lang)}</Label>
            <button style={{ ...BASE.btn, marginLeft: 'auto', fontSize: 10 }} onClick={copy}>
              {copied ? t('ui.copied', lang) : t('ui.copy', lang)}
            </button>
          </div>
          <div style={{
            ...BASE.ta, minHeight: 200, padding: '10px 12px',
            color: COLOR.g5, wordBreak: 'break-all', whiteSpace: 'pre-wrap', overflowY: 'auto',
          }}>
            {output || <span style={{ opacity: 0.3 }}>—</span>}
          </div>
        </>}
      />
    </div>
  )
}
