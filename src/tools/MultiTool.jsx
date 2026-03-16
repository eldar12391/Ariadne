import { useState } from 'react'
import { b64Decode, hexDecode, binDecode, morseDecode, urlDecode } from '@/lib/index.js'
import { rotStr, atbash } from '@/lib/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'

export default function MultiTool() {
  const [inp, setInp] = useState('')

  const results = inp.trim()
    ? [
        { label: 'Base64 → text', value: b64Decode(inp.trim()) },
        { label: 'Hex → text',    value: hexDecode(inp.trim()) },
        { label: 'Binary → text', value: binDecode(inp.trim()) },
        { label: 'ROT13',         value: rotStr(inp, 13, 'latin') },
        { label: 'Atbash',        value: atbash(inp) },
        { label: 'Morse → text',  value: morseDecode(inp) },
        { label: 'Reverse',       value: [...inp].reverse().join('') },
        { label: 'URL decode',    value: urlDecode(inp) },
      ]
    : []

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
      <Label>Try all decodings at once</Label>
      <textarea
        style={{ ...BASE.ta, height: 80 }}
        value={inp}
        onChange={e => setInp(e.target.value)}
        placeholder="Unknown cipher…"
      />

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {results.map(r => (
          <div key={r.label} style={BASE.row}>
            <span style={{ fontSize: 10, color: COLOR.g1, letterSpacing: 1, minWidth: 100, paddingTop: 1, flexShrink: 0 }}>
              {r.label}
            </span>
            <span style={{ color: COLOR.g5, fontFamily: COLOR.mono, fontSize: 13, wordBreak: 'break-all' }}>
              {r.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
