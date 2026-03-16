import { useEffect, useState } from 'react'
import { BASE, COLOR } from '@/tokens.js'
import Label from './Label.jsx'

/**
 * Standard two-column input → output layout used by most encoding/cipher tools.
 */
export default function TwoPane({
  input,
  setInput,
  output,
  children,
  onSwap,
  placeholder = 'Paste text here…',
}) {
  const [narrow, setNarrow] = useState(typeof window !== 'undefined' ? window.innerWidth < 980 : false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 980)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const copy = () => {
    navigator.clipboard?.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: narrow ? '1fr' : '1fr auto 1fr',
        gap: 10,
        alignItems: 'start',
      }}>

        {/* Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Label>Input</Label>
          <textarea
            style={{ ...BASE.ta }}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={placeholder}
          />
        </div>

        {/* Controls */}
        <div style={{
          display: 'flex',
          flexDirection: narrow ? 'row' : 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          paddingTop: narrow ? 0 : 22,
          order: narrow ? 3 : 2,
          minWidth: 36,
        }}>
          {children}
          {onSwap && (
            <button
              style={BASE.iconBtn}
              onClick={onSwap}
              title="Swap I/O"
            >⇅</button>
          )}
          <button
            style={{
              ...BASE.iconBtn,
              ...(copied ? {
                background: 'rgba(54,201,176,0.12)',
                borderColor: 'rgba(54,201,176,0.3)',
                color: '#36c9b0',
              } : {}),
            }}
            onClick={copy}
            title="Copy output"
          >
            {copied ? '✓' : '⧉'}
          </button>
        </div>

        {/* Output */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Label>Output</Label>
            {output && (
              <span style={{
                fontSize: 10, color: COLOR.subtle, fontFamily: COLOR.mono,
              }}>
                {output.length} chars
              </span>
            )}
          </div>
          <textarea
            style={{
              ...BASE.ta,
              color: output ? COLOR.g5 : COLOR.dim,
              background: output ? COLOR.panel : COLOR.panel,
            }}
            value={output}
            readOnly
            placeholder="Result will appear here…"
          />
        </div>

      </div>
    </div>
  )
}
