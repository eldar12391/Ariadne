import { useState } from 'react'
import { EN_FREQ } from '@/lib/index.js'
import Label from '@/components/Label.jsx'
import { BASE, COLOR } from '@/tokens.js'
import { t, getLang } from '@/i18n.js'

/** Russian letter frequencies (%) — Зализняк / Wikipedia */
const RU_FREQ = {
  'о':10.97,'е':8.45,'а':8.01,'и':7.35,'н':6.70,'т':6.26,'с':5.47,'р':4.73,
  'в':4.54,'л':4.40,'к':3.49,'м':3.21,'д':2.98,'п':2.81,'у':2.62,'я':2.01,
  'ы':1.90,'ь':1.74,'г':1.70,'з':1.65,'б':1.59,'ч':1.44,'й':1.21,'х':0.97,
  'ж':0.94,'ш':0.73,'ю':0.64,'ц':0.48,'щ':0.36,'э':0.32,'ф':0.26,'ё':0.20,
  'ъ':0.04,
}

/** Detect if text is mostly Cyrillic */
const hasCyrillic = (str) => (str.match(/[а-яёА-ЯЁ]/g) || []).length > (str.match(/[a-zA-Z]/g) || []).length

/** Extended freq analysis: supports Cyrillic */
function freqAnalysisExt(text) {
  const letters = text.toLowerCase().replace(/[^a-zа-яё]/g, '')
  if (!letters.length) return []
  const counts = {}
  for (const c of letters) counts[c] = (counts[c] ?? 0) + 1
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([char, count]) => ({
      char,
      count,
      pct: (count / letters.length * 100).toFixed(1),
    }))
}

export default function FreqTool() {
  const lang = getLang()
  const [inp,     setInp]     = useState('')
  const [refLang, setRefLang] = useState('auto')

  const results = freqAnalysisExt(inp)
  const maxPct  = parseFloat(results[0]?.pct ?? 1)

  const isCyr    = hasCyrillic(inp)
  const useRu    = refLang === 'ru' || (refLang === 'auto' && isCyr)
  const REF_FREQ = useRu ? RU_FREQ : EN_FREQ

  const letters  = inp.replace(/[^a-zA-Zа-яёА-ЯЁ]/g, '').length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
      <Label>{t('ui.input', lang)}</Label>
      <textarea
        style={{ ...BASE.ta, height: 100 }}
        value={inp}
        onChange={e => setInp(e.target.value)}
        placeholder={t('freq.placeholder', lang)}
      />

      {/* Ref language selector */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <Label>Эталон</Label>
        {['auto','en','ru'].map(l => (
          <button key={l} onClick={() => setRefLang(l)} style={{
            ...BASE.btn, fontSize: 10, padding: '4px 10px',
            background:  refLang === l ? 'rgba(58,140,90,.3)' : 'transparent',
            borderColor: refLang === l ? COLOR.g2 : COLOR.border2,
            color:       refLang === l ? COLOR.g5 : COLOR.dim,
          }}>
            {l === 'auto' ? 'Авто' : l.toUpperCase()}
          </button>
        ))}
        <span style={{ fontSize: 10, opacity: 0.35, marginLeft: 4 }}>
          {useRu ? '(Русский)' : '(English)'}
        </span>
      </div>

      {results.length > 0 && (
        <>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Label>Частоты букв</Label>
            <span style={{ fontSize: 10, opacity: 0.4, marginLeft: 'auto' }}>
              {letters} букв &nbsp;|&nbsp;
              <span style={{ color: 'rgba(255,200,100,.6)' }}>▏ = эталон</span>
            </span>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
            {results.map(({ char, count, pct }) => {
              const refPct = REF_FREQ[char] ?? 0
              return (
                <div key={char} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ color: COLOR.g4, fontWeight: 'bold', width: 18, textAlign: 'center', fontFamily: COLOR.mono }}>
                    {char}
                  </span>
                  <div style={{ flex: 1, background: 'rgba(10,30,18,.5)', borderRadius: 2, height: 14, position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${parseFloat(pct) / maxPct * 100}%`, background: 'rgba(58,140,90,.7)', borderRadius: 2 }} />
                    {refPct > 0 && (
                      <div style={{ position: 'absolute', left: `${refPct / maxPct * 100}%`, top: 0, width: 1, height: '100%', background: 'rgba(255,200,100,.5)' }} />
                    )}
                  </div>
                  <span style={{ fontSize: 11, color: COLOR.text, width: 42, textAlign: 'right' }}>{pct}%</span>
                  <span style={{ fontSize: 10, opacity: 0.3, width: 28, textAlign: 'right' }}>{count}</span>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
