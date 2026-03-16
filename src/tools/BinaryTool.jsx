import { useState } from 'react'
import { binEncode, binDecode }  from '@/lib/index.js'
import { TwoPane, ModeToggle }   from '@/components/index.js'

export default function BinaryTool() {
  const [inp,  setInp]  = useState('')
  const [mode, setMode] = useState('decode')

  const out = mode === 'decode' ? binDecode(inp) : binEncode(inp)

  return (
    <TwoPane
      input={inp} setInput={setInp}
      output={out}
      placeholder={mode === 'decode' ? '01000001 01010010 01000111…' : 'Text to encode…'}
      onSwap={() => { setInp(out); setMode(m => m === 'decode' ? 'encode' : 'decode') }}
    >
      <ModeToggle mode={mode} setMode={setMode} />
    </TwoPane>
  )
}
