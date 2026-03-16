import { useState } from 'react'
import { hexDecode, hexEncode }  from '@/lib/index.js'
import { TwoPane, ModeToggle }   from '@/components/index.js'

export default function HexTool() {
  const [inp,  setInp]  = useState('')
  const [mode, setMode] = useState('decode')

  const out = mode === 'decode' ? hexDecode(inp) : hexEncode(inp)

  return (
    <TwoPane
      input={inp} setInput={setInp}
      output={out}
      onSwap={() => { setInp(out); setMode(m => m === 'decode' ? 'encode' : 'decode') }}
    >
      <ModeToggle mode={mode} setMode={setMode} />
    </TwoPane>
  )
}
