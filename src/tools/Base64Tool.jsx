import { useState } from 'react'
import { b64Decode, b64Encode } from '@/lib/index.js'
import { TwoPane, ModeToggle }  from '@/components/index.js'

export default function Base64Tool() {
  const [inp,  setInp]  = useState('')
  const [mode, setMode] = useState('decode')

  const out = mode === 'decode' ? b64Decode(inp.trim()) : b64Encode(inp)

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
