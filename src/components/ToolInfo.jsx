import { COLOR } from '@/tokens.js'
import { getToolInfo } from '@/toolInfo.js'

const Section = ({ title, value, accent = false }) => {
  if (!value) return null
  return (
    <div style={{
      background: accent ? 'rgba(54,201,176,0.05)' : COLOR.panel,
      border: `1px solid ${accent ? 'rgba(54,201,176,0.15)' : COLOR.border}`,
      borderRadius: 8,
      padding: '10px 12px',
    }}>
      <div style={{
        fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase',
        color: accent ? '#36c9b0' : COLOR.g2, fontFamily: COLOR.ui,
        fontWeight: 700, marginBottom: 6,
      }}>
        {title}
      </div>
      <div style={{
        color: COLOR.text, fontSize: 12.5, lineHeight: 1.65,
        fontFamily: COLOR.ui,
      }}>
        {value}
      </div>
    </div>
  )
}

export default function ToolInfo({ toolId, lang = 'ru', title }) {
  const info = getToolInfo(toolId, lang)

  const labels = lang === 'ru'
    ? {
        panel: 'Справка',
        tool: 'Что делает',
        method: 'Как работает',
        workflow: 'С чего начать',
        example: 'Пример',
        limits: 'Ограничения',
      }
    : {
        panel: 'Reference',
        tool: 'What it does',
        method: 'How it works',
        workflow: 'Where to start',
        example: 'Quick example',
        limits: 'Caveats',
      }

  return (
    <aside style={{
      background: COLOR.panel,
      border: `1px solid ${COLOR.border}`,
      borderRadius: 12,
      padding: '14px',
      width: 280,
      flexShrink: 0,
      maxHeight: '100%',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
    }}>
      {/* Header */}
      <div style={{ marginBottom: 12 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          marginBottom: 6,
        }}>
          <span style={{
            fontSize: 9.5, letterSpacing: '0.14em', textTransform: 'uppercase',
            color: '#36c9b0', fontFamily: COLOR.ui, fontWeight: 700,
          }}>
            {labels.panel}
          </span>
        </div>
        <div style={{
          color: COLOR.g5, fontSize: 13.5, fontWeight: 700,
          lineHeight: 1.3, fontFamily: COLOR.ui,
        }}>
          {title}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        <Section title={labels.tool}     value={info.tool}     accent />
        <Section title={labels.method}   value={info.method} />
        <Section title={labels.workflow} value={info.workflow} />
        <Section title={labels.example}  value={info.example} />
        <Section title={labels.limits}   value={info.limits} />
      </div>
    </aside>
  )
}
