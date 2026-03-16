import { useState } from 'react'
import { BASE, COLOR, EASE } from '@/tokens.js'

/**
 * Drag-and-drop / click-to-upload file zone.
 */
export default function DropZone({
  onFile,
  accept = '*',
  file = null,
  inputId = 'dz-input',
  hint = 'Drop file here or click to select',
  compact = false,
}) {
  const [dragging, setDragging] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const f = e.dataTransfer.files[0]
    if (f) onFile(f)
  }

  return (
    <div
      style={{
        ...BASE.drop,
        minHeight: compact && file ? 48 : 96,
        padding: '10px 14px',
        textAlign: 'center',
        borderColor: dragging ? '#36c9b0' : (file ? COLOR.border2 : COLOR.border),
        background: dragging ? 'rgba(54,201,176,0.06)' : COLOR.panel,
        transition: EASE.std,
      }}
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => document.getElementById(inputId)?.click()}
    >
      {file ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 16 }}>📄</span>
          <div style={{ textAlign: 'left', minWidth: 0 }}>
            <div style={{ fontSize: 12, color: COLOR.g4, fontFamily: COLOR.ui, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 220 }}>
              {file.name}
            </div>
            <div style={{ fontSize: 10, color: COLOR.subtle, fontFamily: COLOR.ui, marginTop: 1 }}>
              click to replace
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 22, opacity: 0.35 }}>↑</span>
          <span style={{ opacity: 0.55, fontSize: 12, lineHeight: 1.5, fontFamily: COLOR.ui }}>{hint}</span>
        </div>
      )}
      <input
        id={inputId}
        type="file"
        accept={accept}
        style={{ display: 'none' }}
        onChange={e => { if (e.target.files[0]) onFile(e.target.files[0]) }}
      />
    </div>
  )
}
