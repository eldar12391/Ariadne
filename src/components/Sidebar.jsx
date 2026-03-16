import { useState } from 'react'
import { MODULES, CATEGORIES } from '@/modules.js'
import { COLOR, BASE, EASE } from '@/tokens.js'
import { t, getLang } from '@/i18n.js'

const CAT_ICONS = {
  Encoding: '⌘',
  Cipher:   '⊕',
  Image:    '◎',
  Audio:    '♫',
  Analysis: '≋',
  Cicada:   'ᚠ',
}

export default function Sidebar({ active, setActive, lang: langProp, mobile = false }) {
  const [query, setQuery] = useState('')
  const lang = langProp || getLang()

  const filtered = MODULES.filter(m => {
    const label = m.labelKey ? t(m.labelKey, lang) : m.label
    const cat   = t('cat.' + m.category, lang)
    const q     = query.toLowerCase()
    return label.toLowerCase().includes(q) || cat.toLowerCase().includes(q) || m.id.includes(q)
  })

  return (
    <aside style={{
      width: mobile ? '100%' : 234,
      maxHeight: mobile ? 260 : 'none',
      flexShrink: 0,
      background: COLOR.bgSide,
      borderRadius: 14,
      border: `1px solid ${COLOR.border}`,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      height: '100%',
      minHeight: 0,
    }}>

      {/* Logo */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 11,
        padding: '18px 16px 16px',
        borderBottom: `1px solid ${COLOR.border}`,
      }}>
        {/* Symbol mark */}
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'rgba(54,201,176,0.10)',
          border: `1px solid rgba(54,201,176,0.25)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          fontSize: 18,
          filter: 'drop-shadow(0 0 8px rgba(54,201,176,0.3))',
        }}>
          ⊗
        </div>
        <div>
          <div style={{
            fontSize: 15, fontWeight: 800, letterSpacing: '0.18em',
            color: COLOR.g5, fontFamily: COLOR.ui,
            lineHeight: 1.2,
          }}>
            ARIADNE
          </div>
          <div style={{
            fontSize: 9.5, letterSpacing: '0.16em',
            color: COLOR.dim, marginTop: 2,
            fontFamily: COLOR.ui, fontWeight: 500,
          }}>
            {t('sidebar.subtitle', lang)}
          </div>
        </div>
      </div>

      {/* Search */}
      <div style={{ padding: '12px 12px 8px' }}>
        <div style={{ position: 'relative' }}>
          <span style={{
            position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
            color: COLOR.subtle, fontSize: 13, pointerEvents: 'none',
          }}>
            ⌕
          </span>
          <input
            style={{
              ...BASE.ta,
              minHeight: 'unset',
              height: 34,
              resize: 'none',
              width: '100%',
              fontSize: 12,
              letterSpacing: '0.03em',
              padding: '6px 10px 6px 28px',
              background: COLOR.panel,
              fontFamily: COLOR.ui,
              lineHeight: 'normal',
            }}
            placeholder={t('sidebar.search', lang)}
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Navigation */}
      <div style={{ overflowY: 'auto', flex: 1, minHeight: 0, paddingBottom: 8 }}>
        {CATEGORIES.map(cat => {
          const mods = filtered.filter(m => m.category === cat)
          if (!mods.length) return null
          return (
            <div key={cat} style={{ marginBottom: 4 }}>
              {/* Category header */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '10px 14px 5px',
              }}>
                <span style={{ fontSize: 11, color: COLOR.subtle }}>{CAT_ICONS[cat] ?? '○'}</span>
                <span style={{
                  fontSize: 9.5, letterSpacing: '0.14em', textTransform: 'uppercase',
                  color: COLOR.subtle, fontFamily: COLOR.ui, fontWeight: 700,
                }}>
                  {t('cat.' + cat, lang)}
                </span>
              </div>

              {/* Items */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: mobile ? '1fr 1fr' : '1fr',
                gap: 1,
                padding: '0 6px',
              }}>
                {mods.map(m => {
                  const label = m.labelKey ? t(m.labelKey, lang) : m.label
                  const isActive = active === m.id
                  return (
                    <button
                      key={m.id}
                      onClick={() => setActive(m.id)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 9,
                        width: '100%', padding: '7px 10px',
                        background: isActive ? 'rgba(54,201,176,0.08)' : 'transparent',
                        border: 'none',
                        borderRadius: 8,
                        cursor: 'pointer', fontSize: 12.5,
                        textAlign: 'left', transition: EASE.fast,
                        fontFamily: COLOR.ui, fontWeight: isActive ? 600 : 400,
                        color: isActive ? COLOR.g5 : COLOR.dim,
                        letterSpacing: '0.01em',
                        position: 'relative',
                      }}
                    >
                      {isActive && (
                        <span style={{
                          position: 'absolute', left: 0, top: '20%', bottom: '20%',
                          width: 2.5, borderRadius: 2,
                          background: '#36c9b0',
                          boxShadow: '0 0 6px rgba(54,201,176,0.5)',
                        }} />
                      )}
                      <span style={{
                        fontSize: 14,
                        opacity: isActive ? 1 : 0.55,
                        flexShrink: 0,
                        width: 18, textAlign: 'center',
                      }}>
                        {m.icon}
                      </span>
                      <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div style={{
        padding: '12px 14px',
        borderTop: `1px solid ${COLOR.border}`,
      }}>
        <div style={{
          opacity: 0.28, fontSize: 10.5, textAlign: 'center',
          lineHeight: 1.7, whiteSpace: 'pre-line',
          fontFamily: COLOR.mono, letterSpacing: '0.04em', color: COLOR.g3,
          fontStyle: 'italic',
        }}>
          {t('sidebar.footer', lang)}
        </div>
      </div>
    </aside>
  )
}
