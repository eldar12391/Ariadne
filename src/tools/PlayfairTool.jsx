/**
 * PlayfairTool — Playfair cipher (encrypt / decrypt)
 * Classic 5×5 grid cipher, used in many ARG/CTF puzzles.
 */
import { useState } from 'react'
import { TwoPane } from '@/components/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'
import { t, getLang } from '@/i18n.js'

// ── Playfair core ─────────────────────────────────────────────────────────────

function buildGrid(keyword) {
  const key = (keyword.toUpperCase() + 'ABCDEFGHIKLMNOPQRSTUVWXYZ')
    .replace(/J/g, 'I')
    .replace(/[^A-Z]/g, '')
  const seen = new Set()
  const grid = []
  for (const ch of key) {
    if (!seen.has(ch)) { seen.add(ch); grid.push(ch) }
  }
  return grid // 25 chars
}

function gridPos(grid, ch) {
  const i = grid.indexOf(ch === 'J' ? 'I' : ch)
  return { row: Math.floor(i / 5), col: i % 5 }
}

function prepareText(text) {
  // Remove non-alpha, uppercase, J→I, insert X between doubles, pad odd
  let s = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '')
  let out = ''
  let i = 0
  while (i < s.length) {
    const a = s[i]
    const b = s[i + 1]
    if (!b) { out += a + 'X'; i++ }
    else if (a === b) { out += a + 'X'; i++ }
    else { out += a + b; i += 2 }
  }
  return out
}

function playfair(text, keyword, decrypt) {
  const grid = buildGrid(keyword || 'KEYWORD')
  const dir  = decrypt ? -1 : 1
  const pairs = decrypt
    ? text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '').match(/.{2}/g) || []
    : prepareText(text).match(/.{2}/g) || []

  return pairs.map(([a, b]) => {
    const pa = gridPos(grid, a), pb = gridPos(grid, b)
    let ra, rb
    if (pa.row === pb.row) {
      ra = grid[pa.row * 5 + ((pa.col + dir + 5) % 5)]
      rb = grid[pb.row * 5 + ((pb.col + dir + 5) % 5)]
    } else if (pa.col === pb.col) {
      ra = grid[((pa.row + dir + 5) % 5) * 5 + pa.col]
      rb = grid[((pb.row + dir + 5) % 5) * 5 + pb.col]
    } else {
      ra = grid[pa.row * 5 + pb.col]
      rb = grid[pb.row * 5 + pa.col]
    }
    return (ra || '?') + (rb || '?')
  }).join(' ')
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function PlayfairTool() {
  const lang = getLang()
  const [input,  setInput]  = useState('')
  const [key,    setKey]    = useState('MONARCHY')
  const [mode,   setMode]   = useState('encrypt')
  const [copied, setCopied] = useState(false)

  const output = (() => {
    try { return playfair(input, key, mode === 'decrypt') }
    catch (e) { return '⚠ ' + e.message }
  })()

  const grid = buildGrid(key)

  const copy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true); setTimeout(() => setCopied(false), 1200)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Key + mode row */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 180 }}>
          <Label>{t('ui.key', lang)}</Label>
          <input
            value={key}
            onChange={e => setKey(e.target.value.toUpperCase().replace(/[^A-Z]/g,''))}
            placeholder={t('playfair.key_hint', lang)}
            style={{ ...BASE.ta, minHeight: 'unset', height: 36, marginTop: 6, fontSize: 14, letterSpacing: 2 }}
          />
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 20 }}>
          {['encrypt','decrypt'].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              ...BASE.modeBtn,
              background:   mode === m ? 'rgba(58,140,90,.3)' : 'rgba(10,30,18,.5)',
              borderColor:  mode === m ? COLOR.g2 : COLOR.border2,
              color:        mode === m ? COLOR.g5 : COLOR.dim,
            }}>
              {t(m === 'encrypt' ? 'ui.encrypt' : 'ui.decrypt', lang)}
            </button>
          ))}
        </div>
      </div>

      {/* 5×5 grid visualisation */}
      <div>
        <Label>5×5 Playfair Grid</Label>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(5,1fr)',
          gap: 4, marginTop: 8, maxWidth: 200,
        }}>
          {grid.map((ch, i) => (
            <div key={i} style={{
              textAlign: 'center', padding: '7px 0',
              background: 'rgba(20,60,35,.4)',
              border: `1px solid ${COLOR.border2}`,
              borderRadius: 3,
              fontFamily: COLOR.mono, fontSize: 14, color: COLOR.g4,
              letterSpacing: 1,
            }}>{ch}</div>
          ))}
        </div>
        <div style={{ fontSize: 10, opacity: 0.35, marginTop: 6 }}>
          {t('playfair.mode_pad', lang)} · J→I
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
            placeholder={mode === 'encrypt' ? 'HELLO WORLD' : 'KD SK…'}
          />
        </>}
        right={<>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Label>{t('ui.output', lang)}</Label>
            <button style={{ ...BASE.btn, marginLeft: 'auto', fontSize: 10 }} onClick={copy}>
              {copied ? t('ui.copied', lang) : t('ui.copy', lang)}
            </button>
          </div>
          <div style={{
            ...BASE.ta, minHeight: 200, padding: '10px 12px',
            color: COLOR.g5, display: 'flex', alignItems: 'flex-start',
            wordBreak: 'break-all', whiteSpace: 'pre-wrap', overflowY: 'auto',
          }}>
            {output || <span style={{ opacity: 0.3 }}>—</span>}
          </div>
        </>}
      />
    </div>
  )
}
