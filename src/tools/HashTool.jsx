import { useState } from 'react'
import { identifyHash } from '@/lib/index.js'
import Label from '@/components/Label.jsx'
import { BASE } from '@/tokens.js'

export default function HashTool() {
  const [inp, setInp] = useState('')

  const matches = inp.trim() ? identifyHash(inp) : []

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Label>Paste hash / string</Label>
      <textarea
        style={{ ...BASE.ta, height: 80 }}
        value={inp}
        onChange={e => setInp(e.target.value)}
        placeholder="5f4dcc3b5aa765d61d8327deb882cf99"
      />

      <Label>Identified formats</Label>
      {!matches.length && (
        <div style={{ opacity: 0.3, fontSize: 12, fontStyle: 'italic' }}>
          No match — paste a hash above
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {matches.map(m => <div key={m.name} style={BASE.badge}>{m.name}</div>)}
      </div>

      {inp.trim() && (
        <div style={{ fontSize: 11, opacity: 0.4 }}>
          Length: {inp.trim().length} chars
        </div>
      )}
    </div>
  )
}
