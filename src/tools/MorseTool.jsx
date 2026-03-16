import { useState } from 'react'
import { morseEncode, morseDecode } from '@/lib/index.js'
import { TwoPane, ModeToggle }      from '@/components/index.js'

export default function MorseTool() {
  const [inp,  setInp]  = useState('')
  const [mode, setMode] = useState('decode')

  const out = mode === 'decode' ? morseDecode(inp) : morseEncode(inp)

  return (
    <TwoPane
      input={inp} setInput={setInp}
      output={out}
      placeholder={mode === 'decode' ? '.- .-. .. .- -.. -. .' : 'Text to encode…'}
      onSwap={() => { setInp(out); setMode(m => m === 'decode' ? 'encode' : 'decode') }}
    >
      <ModeToggle mode={mode} setMode={setMode} />
    </TwoPane>
  )
}
