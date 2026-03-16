import { useState } from 'react'
import { rotStr, ALPHABETS } from '@/lib/index.js'
import { TwoPane } from '@/components/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'

const LANGS = [
  { id: 'latin',   label: 'Latin (26)' },
  { id: 'russian', label: 'Russian (33)' },
]

export default function RotTool() {
  const [inp,  setInp]  = useState('')
  const [n,    setN]    = useState(13)
  const [lang, setLang] = useState('latin')

  const maxShift = ALPHABETS[lang].lower.length
  const out = rotStr(inp, n, lang)

  return (
    <TwoPane input={inp} setInput={setInp} output={out}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>

        {/* Language selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
          <Label>Language</Label>
          {LANGS.map(l => (
            <button
              key={l.id}
              onClick={() => { setLang(l.id); setN(1) }}
              style={{
                ...BASE.modeBtn,
                background:  lang === l.id ? '#2a5c3f'  : 'transparent',
                color:       lang === l.id ? COLOR.g5    : COLOR.g1,
                borderColor: lang === l.id ? COLOR.g2    : COLOR.border2,
                fontSize: 9, padding: '4px 8px', whiteSpace: 'nowrap',
              }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Shift control */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <Label>Shift (1–100)</Label>
          <input
            type="number" min={1} max={100} value={n}
            onChange={e => setN(Math.min(100, Math.max(1, Number(e.target.value))))}
            style={{ ...BASE.numInput, width: 64 }}
          />
          <input
            type="range" min={1} max={100} value={n}
            onChange={e => setN(Number(e.target.value))}
            style={{ width: 64, accentColor: COLOR.g2 }}
          />
          <span style={{ fontSize: 9, opacity: 0.5, letterSpacing: 1 }}>
            eff.&nbsp;{(n % maxShift) || maxShift}/{maxShift}
          </span>
        </div>

      </div>
    </TwoPane>
  )
}
