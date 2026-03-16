import { useState } from 'react'
import { caesarBrute } from '@/lib/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'

const LANGS = [
  { id: 'latin',   label: 'Latin' },
  { id: 'russian', label: 'Russian' },
]

export default function BruteTool() {
  const [inp,  setInp]  = useState('')
  const [lang, setLang] = useState('latin')

  const results = caesarBrute(inp, lang)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>

      {/* Input + language toggle */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
          <Label>Input text</Label>
          <textarea
            style={{ ...BASE.ta, height: 80, marginTop: 6 }}
            value={inp}
            onChange={e => setInp(e.target.value)}
            placeholder="Ciphertext…"
          />
        </div>
        <div style={{ display: 'flex', gap: 6, paddingBottom: 4 }}>
          {LANGS.map(l => (
            <button
              key={l.id}
              onClick={() => setLang(l.id)}
              style={{
                ...BASE.modeBtn,
                background:  lang === l.id ? '#2a5c3f'  : 'transparent',
                color:       lang === l.id ? COLOR.g5    : COLOR.g1,
                borderColor: lang === l.id ? COLOR.g2    : COLOR.border2,
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <Label>All {results.length} shifts</Label>
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {results.map(r => (
          <div key={r.shift} style={BASE.row}>
            <span style={{ fontSize: 10, color: COLOR.g1, letterSpacing: 1, minWidth: 60, paddingTop: 1, flexShrink: 0 }}>
              +{r.shift}
            </span>
            <span style={{ color: COLOR.g5, fontFamily: COLOR.mono, fontSize: 13 }}>
              {r.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
