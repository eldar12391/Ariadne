import { useState } from 'react'
import { atbash }   from '@/lib/index.js'
import { TwoPane }  from '@/components/index.js'

export default function AtbashTool() {
  const [inp, setInp] = useState('')
  const out = atbash(inp)

  return (
    <TwoPane
      input={inp}
      setInput={setInp}
      output={out}
      onSwap={() => setInp(out)}
    >
      <span style={{ fontSize: 22, opacity: 0.4 }}>⇌</span>
    </TwoPane>
  )
}
