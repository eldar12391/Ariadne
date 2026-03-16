import { useMemo, useState } from 'react'
import { TwoPane } from '@/components/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'

const EN = "`qwertyuiop[]\\asdfghjkl;'zxcvbnm,./"
const RU = "ёйцукенгшщзхъ\\фывапролджэячсмитьбю."

function buildMaps() {
  const enToRu = new Map()
  const ruToEn = new Map()

  for (let i = 0; i < EN.length; i++) {
    enToRu.set(EN[i], RU[i])
    ruToEn.set(RU[i], EN[i])
  }

  return { enToRu, ruToEn }
}

const { enToRu, ruToEn } = buildMaps()

function remapChar(ch, map) {
  const lower = ch.toLowerCase()
  const mapped = map.get(lower)
  if (!mapped) return ch
  const isUpper = ch !== lower
  return isUpper ? mapped.toUpperCase() : mapped
}

function convertLayout(text, mode) {
  const map = mode === 'en-ru' ? enToRu : ruToEn
  return Array.from(text).map(ch => remapChar(ch, map)).join('')
}

export default function LayoutTool() {
  const [input, setInput] = useState('ghbdtn, rfr ltkf?')
  const [mode, setMode] = useState('en-ru')

  const output = useMemo(() => convertLayout(input, mode), [input, mode])

  const dirBtn = (id, label) => (
    <button
      key={id}
      onClick={() => setMode(id)}
      style={{
        ...BASE.btn,
        width: 88,
        fontSize: 11,
        padding: '6px 8px',
        background: mode === id ? 'linear-gradient(180deg,#446985,#2f4c63)' : COLOR.panel,
        borderColor: mode === id ? COLOR.g2 : COLOR.border2,
        color: mode === id ? COLOR.g5 : COLOR.g2,
      }}
    >
      {label}
    </button>
  )

  return (
    <TwoPane
      input={input}
      setInput={setInput}
      output={output}
      placeholder="ghbdtn"
      onSwap={() => setInput(output)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
        <Label>Direction</Label>
        {dirBtn('en-ru', 'EN -> RU')}
        {dirBtn('ru-en', 'RU -> EN')}
      </div>
    </TwoPane>
  )
}
