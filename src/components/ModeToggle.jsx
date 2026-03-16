import { BASE, COLOR } from '@/tokens.js'

/**
 * Two-button toggle (e.g. decode / encode)
 */
export default function ModeToggle({ mode, setMode, a = 'decode', b = 'encode' }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 4,
      background: COLOR.panel,
      border: `1px solid ${COLOR.border}`,
      borderRadius: 9,
      padding: 3,
    }}>
      {[a, b].map(v => (
        <button
          key={v}
          onClick={() => setMode(v)}
          style={{
            ...BASE.modeBtn,
            background:  mode === v ? COLOR.panel2 : 'transparent',
            color:       mode === v ? COLOR.g5 : COLOR.subtle,
            borderColor: mode === v ? COLOR.border2 : 'transparent',
            minWidth: 80,
            fontSize: 10,
            letterSpacing: '0.1em',
            padding: '5px 10px',
            borderRadius: 6,
          }}
        >
          {v.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
