import { useState } from 'react'
import { vigenereEncode, vigenereDecode } from '@/lib/index.js'
import { TwoPane, ModeToggle } from '@/components/index.js'
import Label from '@/components/Label.jsx'
import { BASE } from '@/tokens.js'

export default function VigenereTool() {
  const [inp,  setInp]  = useState('')
  const [key,  setKey]  = useState('')
  const [mode, setMode] = useState('decode')

  const out = mode === 'decode' ? vigenereDecode(inp, key) : vigenereEncode(inp, key)

  return (
    <TwoPane
      input={inp} setInput={setInp}
      output={out}
      onSwap={() => { setInp(out); setMode(m => m === 'decode' ? 'encode' : 'decode') }}
    >
      <ModeToggle mode={mode} setMode={setMode} />
      <Label>Key</Label>
      <input
        value={key}
        onChange={e => setKey(e.target.value)}
        placeholder="KEY"
        style={{ ...BASE.numInput, width: 80, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}
      />
    </TwoPane>
  )
}
