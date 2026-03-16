import { COLOR } from '@/tokens.js'
import { getToolFaq } from '@/faq.js'

export default function ToolFaq({ toolId, lang = 'ru', title }) {
  const items = getToolFaq(toolId, lang)
  if (!items.length) return null

  const faqTitle = lang === 'ru' ? 'FAQ по инструменту' : 'Tool FAQ'
  const faqHint = lang === 'ru'
    ? 'Короткие ответы по типовым вопросам'
    : 'Quick answers for common use-cases'

  return (
    <aside style={{
      background: 'linear-gradient(180deg, rgba(22,34,47,.9), rgba(15,25,36,.86))',
      border: `1px solid ${COLOR.border}`,
      borderRadius: 14,
      padding: '14px 14px 10px',
      minWidth: 300,
      maxWidth: 360,
      maxHeight: '100%',
      overflowY: 'auto',
      boxShadow: '0 8px 24px rgba(0,0,0,.22)',
    }}>
      <div style={{ marginBottom: 12 }}>
        <div style={{ color: COLOR.g5, fontSize: 16, fontWeight: 700, lineHeight: 1.25 }}>
          {faqTitle}
        </div>
        <div style={{ color: COLOR.g2, fontSize: 12, marginTop: 4, lineHeight: 1.45 }}>
          {title}
        </div>
        <div style={{ color: COLOR.dim, fontSize: 11, marginTop: 3 }}>
          {faqHint}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((item, idx) => (
          <details
            key={idx}
            style={{
              background: COLOR.panel,
              border: `1px solid ${COLOR.border}`,
              borderRadius: 10,
              padding: '8px 10px',
            }}
          >
            <summary style={{ cursor: 'pointer', color: COLOR.g4, fontSize: 13, fontWeight: 600, lineHeight: 1.45 }}>
              {item.q}
            </summary>
            <div style={{ color: COLOR.text, fontSize: 13, marginTop: 8, lineHeight: 1.6 }}>
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </aside>
  )
}
