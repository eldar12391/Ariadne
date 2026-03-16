import { useEffect, useState } from 'react'
import { MODULES }  from '@/modules.js'
import { Sidebar, ToolInfo }  from '@/components/index.js'
import { COLOR, EASE }    from '@/tokens.js'
import { t, getLang, setLang } from '@/i18n.js'

const SCALE_KEY = 'ariadne_ui_scale'

// ── Tool imports ──────────────────────────────────────────────────────────────
import Base64Tool    from '@/tools/Base64Tool.jsx'
import HexTool       from '@/tools/HexTool.jsx'
import MorseTool     from '@/tools/MorseTool.jsx'
import BinaryTool    from '@/tools/BinaryTool.jsx'
import LayoutTool    from '@/tools/LayoutTool.jsx'
import RotTool       from '@/tools/RotTool.jsx'
import AtbashTool    from '@/tools/AtbashTool.jsx'
import BruteTool     from '@/tools/BruteTool.jsx'
import VigenereTool  from '@/tools/VigenereTool.jsx'
import PlayfairTool  from '@/tools/PlayfairTool.jsx'
import BaconTool     from '@/tools/BaconTool.jsx'
import XorTool       from '@/tools/XorTool.jsx'
import RailFenceTool from '@/tools/RailFenceTool.jsx'
import TranspositionTool from '@/tools/TranspositionTool.jsx'
import NullCipherTool from '@/tools/NullCipherTool.jsx'
import StegTool      from '@/tools/StegTool.jsx'
import QrTool        from '@/tools/QrTool.jsx'
import ExifTool      from '@/tools/ExifTool.jsx'
import FileParseTool from '@/tools/FileParseTool.jsx'
import AudioTool     from '@/tools/AudioTool.jsx'
import HashTool      from '@/tools/HashTool.jsx'
import MultiTool     from '@/tools/MultiTool.jsx'
import FreqTool      from '@/tools/FreqTool.jsx'
import PrimeTool     from '@/tools/PrimeTool.jsx'
import RuneTool      from '@/tools/RuneTool.jsx'

/**
 * TOOL_MAP — register new tools here (and in modules.js)
 */
const TOOL_MAP = {
  base64:   Base64Tool,
  hex:      HexTool,
  morse:    MorseTool,
  binary:   BinaryTool,
  layout:   LayoutTool,
  rot:      RotTool,
  atbash:   AtbashTool,
  brute:    BruteTool,
  vigenere: VigenereTool,
  playfair: PlayfairTool,
  bacon:    BaconTool,
  xor:      XorTool,
  railfence: RailFenceTool,
  transposition: TranspositionTool,
  nullcipher: NullCipherTool,
  steg:     StegTool,
  qr:       QrTool,
  exif:     ExifTool,
  pngparse: FileParseTool,
  audio:    AudioTool,
  hash:     HashTool,
  multi:    MultiTool,
  freq:     FreqTool,
  primes:   PrimeTool,
  runes:    RuneTool,
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState('base64')
  const [lang,   setLangState] = useState(getLang())
  const [mobile, setMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 960 : false)
  const [uiScale, setUiScale] = useState(() => {
    if (typeof localStorage === 'undefined') return 1.0
    const saved = Number(localStorage.getItem(SCALE_KEY) || '1.0')
    return Number.isFinite(saved) ? Math.min(1.35, Math.max(0.85, saved)) : 1.0
  })

  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < 960)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SCALE_KEY, String(uiScale))
    }
  }, [uiScale])

  const toggleLang = () => {
    const next = lang === 'ru' ? 'en' : 'ru'
    setLang(next)
    setLangState(next)
  }

  const ActiveTool   = TOOL_MAP[active] ?? (() => (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: 200, opacity: 0.3, fontSize: 14, fontFamily: COLOR.ui,
      color: COLOR.dim,
    }}>
      {t('ui.coming_soon', lang)}
    </div>
  ))
  const activeModule = MODULES.find(m => m.id === active)
  const toolLabel    = activeModule?.labelKey ? t(activeModule.labelKey, lang) : activeModule?.label
  const catLabel     = activeModule?.category ? t('cat.' + activeModule.category, lang) : ''
  const bumpScale = (delta) => setUiScale(v => Math.min(1.35, Math.max(0.85, Number((v + delta).toFixed(2)))))
  const scaleLabel = `${Math.round(uiScale * 100)}%`

  return (
    <div style={{
      display: 'flex',
      height: '100dvh',
      width: '100%',
      background: COLOR.bg,
      fontFamily: COLOR.ui,
      color: COLOR.dim,
      overflow: 'hidden',
      padding: mobile ? 8 : 12,
      gap: mobile ? 8 : 10,
      flexDirection: mobile ? 'column' : 'row',
      boxSizing: 'border-box',
    }}>

      {/* Subtle noise overlay */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100,
        background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.035\'/%3E%3C/svg%3E")',
        opacity: 0.4,
      }} />

      <Sidebar active={active} setActive={setActive} lang={lang} mobile={mobile} />

      {/* Main content area */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        minWidth: 0,
        background: COLOR.bgSide,
        border: `1px solid ${COLOR.border}`,
        borderRadius: 14,
        zoom: uiScale,
      }}>

        {/* Topbar */}
        <div style={{
          padding: '14px 18px',
          borderBottom: `1px solid ${COLOR.border}`,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          background: COLOR.bg,
          flexShrink: 0,
        }}>
          {/* Tool identity */}
          <div style={{
            width: 38, height: 38, borderRadius: 9,
            background: 'rgba(108,174,210,0.08)',
            border: `1px solid ${COLOR.border2}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, flexShrink: 0,
          }}>
            {activeModule?.icon}
          </div>

          <div style={{ minWidth: 0 }}>
            <div style={{
              fontSize: 15, fontWeight: 700, color: COLOR.g5,
              fontFamily: COLOR.ui, lineHeight: 1.2,
              letterSpacing: '-0.01em',
            }}>
              {toolLabel}
            </div>
            <div style={{
              fontSize: 10.5, color: COLOR.subtle, marginTop: 2,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              fontFamily: COLOR.ui,
            }}>
              {catLabel}
            </div>
          </div>

          {!mobile && <div style={{
            flex: 1,
            height: 1,
            background: `linear-gradient(90deg, ${COLOR.border}, transparent)`,
          }} />}

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto' }}>
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              title="Switch language / Сменить язык"
              style={{
                background: 'transparent',
                border: `1px solid ${COLOR.border2}`,
                borderRadius: 8,
                color: COLOR.dim,
                cursor: 'pointer',
                fontSize: 11,
                letterSpacing: '0.1em',
                padding: '5px 10px',
                fontFamily: COLOR.ui,
                fontWeight: 700,
                transition: EASE.fast,
              }}
            >
              {lang === 'ru' ? 'EN' : 'RU'}
            </button>

            {/* Scale controls */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: COLOR.panel,
              border: `1px solid ${COLOR.border}`,
              borderRadius: 8,
              padding: '2px 4px',
            }}>
              <button
                style={{
                  background: 'transparent', border: 'none',
                  color: COLOR.dim, cursor: 'pointer',
                  fontSize: 15, width: 24, height: 24,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: 5, transition: EASE.fast,
                  fontFamily: COLOR.ui,
                }}
                onClick={() => bumpScale(-0.05)}
                aria-label="Decrease scale"
              >
                −
              </button>
              <div style={{
                color: COLOR.subtle, width: 38, textAlign: 'center',
                fontSize: 10.5, fontWeight: 700, fontFamily: COLOR.mono,
                letterSpacing: '0.04em',
              }}>
                {scaleLabel}
              </div>
              <button
                style={{
                  background: 'transparent', border: 'none',
                  color: COLOR.dim, cursor: 'pointer',
                  fontSize: 15, width: 24, height: 24,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: 5, transition: EASE.fast,
                  fontFamily: COLOR.ui,
                }}
                onClick={() => bumpScale(0.05)}
                aria-label="Increase scale"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Tool area */}
        <div style={{
          flex: 1,
          padding: '16px',
          overflowY: 'auto',
          minHeight: 0,
        }}>
          <div style={{
            display: 'flex',
            gap: 12,
            height: '100%',
            minHeight: 0,
            flexDirection: mobile ? 'column' : 'row',
          }}>
            {/* Tool card */}
            <div style={{
              flex: 1,
              minWidth: 0,
              background: COLOR.bg,
              border: `1px solid ${COLOR.border}`,
              borderRadius: 12,
              padding: '16px',
              overflowY: 'auto',
            }}>
              <ActiveTool lang={lang} />
            </div>

            {/* Info panel */}
            {!mobile && <ToolInfo toolId={active} lang={lang} title={toolLabel} />}
          </div>
        </div>
      </main>
    </div>
  )
}
