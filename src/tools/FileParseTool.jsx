import { useState, useCallback } from 'react'
import { isPng, parsePngChunks, INTERESTING_CHUNKS, extractStrings, hexDump } from '@/lib/index.js'
import { DropZone } from '@/components/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'

const TABS = [
  { id: 'chunks',  label: 'PNG Chunks' },
  { id: 'strings', label: 'Strings' },
  { id: 'hex',     label: 'Hex Dump' },
]

const keepPrintableAscii = (text) => {
  let out = ''
  for (const ch of text) {
    const code = ch.charCodeAt(0)
    if (code >= 32 && code <= 126) out += ch
  }
  return out
}

const formatChunkText = (text) => {
  let out = ''
  for (const ch of text) {
    const code = ch.charCodeAt(0)
    if (code === 0) {
      out += ' ↵ '
      continue
    }
    const isAllowed = (code >= 32 && code <= 126) || code === 9 || code === 10 || code === 13
    out += isAllowed ? ch : '·'
  }
  return out
}

export default function FileParseTool() {
  const [file,    setFile]    = useState(null)
  const [chunks,  setChunks]  = useState([])
  const [strings, setStrings] = useState([])
  const [dump,    setDump]    = useState('')
  const [error,   setError]   = useState('')
  const [tab,     setTab]     = useState('chunks')
  const [minLen,  setMinLen]  = useState(4)

  const process = useCallback((f, ml = 4) => {
    setFile(f); setError(''); setChunks([]); setStrings([]); setDump('')
    const reader = new FileReader()
    reader.onload = (e) => {
      const bytes = new Uint8Array(e.target.result)
      const strs  = extractStrings(bytes, ml)
      const dmp   = hexDump(bytes)
      setStrings(strs); setDump(dmp)

      if (!isPng(bytes)) {
        setError('⚠ Not a PNG — showing raw string extraction & hex dump')
        setTab('strings')
        return
      }
      try {
        setChunks(parsePngChunks(bytes))
        setTab('chunks')
      } catch (ex) {
        setError('⚠ Parse error: ' + ex.message)
      }
    }
    reader.readAsArrayBuffer(f)
  }, [])

  const reExtract = () => { if (file) process(file, minLen) }

  const hasContent = chunks.length > 0 || strings.length > 0 || dump

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <DropZone
        onFile={f => process(f)}
        file={file}
        inputId="fp-file"
        hint="Drop any file — PNG, JPG, ZIP, BMP…"
        compact
      />

      {error && (
        <div style={{ color: '#e07070', fontSize: 12, padding: '6px 10px', background: 'rgba(80,20,20,.3)', borderRadius: 4, border: '1px solid #5a2a2a' }}>
          {error}
        </div>
      )}

      {hasContent && (
        <>
          {/* Tab bar */}
          <div style={{ display: 'flex', gap: 6, borderBottom: `1px solid ${COLOR.border}`, paddingBottom: 8 }}>
            {TABS.map(t => {
              const count = t.id === 'chunks' ? chunks.length : t.id === 'strings' ? strings.length : null
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  style={{
                    ...BASE.btn,
                    background:  tab === t.id ? 'rgba(58,140,90,.3)' : 'transparent',
                    borderColor: tab === t.id ? COLOR.g2 : COLOR.border2,
                    color:       tab === t.id ? COLOR.g5 : COLOR.dim,
                  }}
                >
                  {t.label}{count ? ` (${count})` : ''}
                </button>
              )
            })}
          </div>

          {/* PNG Chunks */}
          {tab === 'chunks' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {chunks.length === 0 && <div style={{ opacity: 0.3, fontSize: 12 }}>No chunks parsed</div>}
              {chunks.map((ch, i) => {
                const interesting = INTERESTING_CHUNKS.has(ch.type)
                const hasText     = ch.text && keepPrintableAscii(ch.text).trim().length > 3
                return (
                  <div key={i} style={{
                    border: `1px solid ${interesting ? COLOR.g2 : COLOR.border}`,
                    borderRadius: 4, padding: '8px 12px',
                    background: interesting ? 'rgba(40,100,60,.15)' : 'rgba(10,30,18,.4)',
                  }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: hasText ? 6 : 0 }}>
                      <span style={{ color: interesting ? COLOR.g4 : COLOR.g1, fontWeight: 'bold', letterSpacing: 1, fontSize: 13 }}>
                        {ch.type}
                      </span>
                      <span style={{ fontSize: 10, opacity: 0.4 }}>{ch.len} bytes</span>
                      <span style={{ fontSize: 10, opacity: 0.3 }}>CRC: {ch.crc}</span>
                      {interesting && <span style={{ fontSize: 9, color: COLOR.g3, marginLeft: 'auto', letterSpacing: 1 }}>★ INTERESTING</span>}
                    </div>
                    {hasText && (
                      <div style={{ fontFamily: COLOR.mono, fontSize: 12, color: COLOR.g5, wordBreak: 'break-all', whiteSpace: 'pre-wrap', padding: '6px 8px', background: 'rgba(0,0,0,.2)', borderRadius: 3 }}>
                        {formatChunkText(ch.text)}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Strings */}
          {tab === 'strings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Label>Min length</Label>
                <input type="number" min={2} max={32} value={minLen}
                  onChange={e => setMinLen(Number(e.target.value))}
                  style={{ ...BASE.numInput, width: 48 }} />
                <button style={BASE.btn} onClick={reExtract}>Re-scan</button>
                <span style={{ fontSize: 10, opacity: 0.4, marginLeft: 'auto' }}>{strings.length} strings</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, maxHeight: 460, overflowY: 'auto' }}>
                {strings.map((str, i) => (
                  <div key={i} style={BASE.row}>
                    <span style={{ fontSize: 10, color: COLOR.g1, minWidth: 36, paddingTop: 1, flexShrink: 0 }}>{str.length}</span>
                    <span style={{ color: COLOR.g5, fontFamily: COLOR.mono, fontSize: 12, wordBreak: 'break-all' }}>{str}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hex dump */}
          {tab === 'hex' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 10, opacity: 0.4 }}>First 256 bytes</span>
              <pre style={{ fontFamily: COLOR.mono, fontSize: 11, color: COLOR.text, background: 'rgba(10,30,18,.6)', border: `1px solid ${COLOR.border}`, borderRadius: 4, padding: '10px 12px', overflowX: 'auto', lineHeight: 1.7 }}>
                {dump}
              </pre>
            </div>
          )}
        </>
      )}
    </div>
  )
}
