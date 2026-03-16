/**
 * NullCipherTool — Null cipher & Book cipher extractor
 *
 * Null cipher: hidden message formed by taking the Nth letter of each word,
 * or every Nth character, every Nth word, etc.
 * Used in Cicada 3301 and many historical/ARG puzzles.
 *
 * Book cipher: reference to positions in a shared text (page.line.word or similar).
 */
import { useState } from 'react'
import { BASE, COLOR } from '@/tokens.js'
import Label from '@/components/Label.jsx'

// ── Null cipher extraction ────────────────────────────────────────────────────

function extractNthCharOfWord(text, n) {
  return text.split(/\s+/)
    .filter(w => w.replace(/[^a-zA-Zа-яёА-ЯЁ]/g,'').length >= n)
    .map(w => {
      const letters = w.replace(/[^a-zA-Zа-яёА-ЯЁ]/g,'')
      return letters[n - 1] || ''
    })
    .join('')
}

function extractNthWord(text, n) {
  const words = text.split(/\s+/).filter(Boolean)
  const result = []
  for (let i = n - 1; i < words.length; i += n) {
    result.push(words[i])
  }
  return result.join(' ')
}

function extractNthChar(text, n) {
  return text.split('').filter((_, i) => (i + 1) % n === 0).join('')
}

function extractFirstLetterEachWord(text) {
  return text.split(/\s+/).filter(Boolean)
    .map(w => w.replace(/[^a-zA-Zа-яёА-ЯЁ]/g,'')[0] || '')
    .join('')
}

function extractLastLetterEachWord(text) {
  return text.split(/\s+/).filter(Boolean)
    .map(w => { const l = w.replace(/[^a-zA-Zа-яёА-ЯЁ]/g,''); return l[l.length-1] || '' })
    .join('')
}

function extractNthSentence(text, n) {
  const sents = text.split(/[.!?]+/).map(s=>s.trim()).filter(Boolean)
  return sents.filter((_,i)=>(i+1)%n===0).join(' | ')
}

// Book cipher decoder
function bookCipher(referenceText, indices) {
  // indices format: "1,2,3" or "1-2-3" pairs meaning word index
  const words = referenceText.split(/\s+/).filter(Boolean)
  return indices.split(/[\s,;]+/).map(idx => {
    const n = parseInt(idx)
    if (isNaN(n) || n < 1 || n > words.length) return '?'
    return words[n - 1]
  }).join(' ')
}

// ── Component ─────────────────────────────────────────────────────────────────

const METHODS = [
  { id:'first_letter',  label:'1-я буква каждого слова',     desc:'Акростих' },
  { id:'last_letter',   label:'Посл. буква каждого слова',   desc:'Телестих' },
  { id:'nth_char_word', label:'N-я буква каждого слова',     desc:'Нужно N' },
  { id:'nth_word',      label:'Каждое N-е слово',            desc:'Нужно N' },
  { id:'nth_char',      label:'Каждый N-й символ',          desc:'Нужно N' },
  { id:'nth_sentence',  label:'Каждое N-е предложение',      desc:'Нужно N' },
]

export default function NullCipherTool() {
  const [text,    setText]   = useState('')
  const [method,  setMethod] = useState('first_letter')
  const [n,       setN]      = useState(1)
  const [bookRef, setBookRef]= useState('')
  const [bookIdx, setBookIdx]= useState('')
  const [tab,     setTab]    = useState('null')

  const needsN = ['nth_char_word','nth_word','nth_char','nth_sentence'].includes(method)

  const output = (() => {
    if (!text) return ''
    switch (method) {
      case 'first_letter':  return extractFirstLetterEachWord(text)
      case 'last_letter':   return extractLastLetterEachWord(text)
      case 'nth_char_word': return extractNthCharOfWord(text, n)
      case 'nth_word':      return extractNthWord(text, n)
      case 'nth_char':      return extractNthChar(text, n)
      case 'nth_sentence':  return extractNthSentence(text, n)
      default:              return ''
    }
  })()

  const bookOutput = bookRef && bookIdx ? bookCipher(bookRef, bookIdx) : ''

  // Auto brute — show all single-letter extractions
  const brute = text ? METHODS.filter(m=>!['nth_char_word','nth_word','nth_char','nth_sentence'].includes(m.id)).map(m => {
    let r = ''
    if (m.id==='first_letter') r = extractFirstLetterEachWord(text)
    if (m.id==='last_letter')  r = extractLastLetterEachWord(text)
    return { label: m.label, result: r }
  }) : []

  const copy = (str) => navigator.clipboard.writeText(str)

  const tabBtn = (id, label) => (
    <button onClick={()=>setTab(id)} style={{
      ...BASE.btn, fontSize:11,
      background:  tab===id ? 'rgba(58,140,90,.3)' : 'transparent',
      borderColor: tab===id ? COLOR.g2 : COLOR.border2,
      color:       tab===id ? COLOR.g5 : COLOR.dim,
    }}>{label}</button>
  )

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

      <div style={{ fontSize:10, opacity:0.4, lineHeight:1.7, borderLeft:`2px solid ${COLOR.g0}`, paddingLeft:10 }}>
        Нулевой шифр скрывает послание в открытом тексте — первые буквы слов, каждое N-е слово…
        Cicada использовала акростихи и позиционные шифры для сокрытия следующих подсказок.
      </div>

      <div style={{ display:'flex', gap:6 }}>
        {tabBtn('null','Нулевой шифр')}
        {tabBtn('book','Книжный шифр')}
      </div>

      {/* ── NULL CIPHER ── */}
      {tab === 'null' && (
        <>
          <div>
            <Label>Исходный текст</Label>
            <textarea
              style={{ ...BASE.ta, height:120, marginTop:6 }}
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder={'Вставьте подозрительный текст…\n\nНапример: "Free nations of earth join in our quest..."'}
            />
          </div>

          <div style={{ display:'flex', gap:10, alignItems:'center', flexWrap:'wrap' }}>
            <div style={{ flex:1, minWidth:200 }}>
              <Label>Метод извлечения</Label>
              <select value={method} onChange={e=>setMethod(e.target.value)} style={{ ...BASE.select, width:'100%', marginTop:6 }}>
                {METHODS.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
            </div>
            {needsN && (
              <div style={{ display:'flex', gap:6, alignItems:'center', marginTop:18 }}>
                <Label>N =</Label>
                <input type="number" min={1} max={50} value={n}
                  onChange={e=>setN(Math.max(1,Number(e.target.value)))}
                  style={{ ...BASE.numInput, width:52 }} />
              </div>
            )}
          </div>

          {output && (
            <div>
              <div style={{ display:'flex', alignItems:'center', marginBottom:6 }}>
                <Label>Извлечённое</Label>
                <button style={{ ...BASE.btn, marginLeft:'auto', fontSize:10 }} onClick={()=>copy(output)}>⎘ Копировать</button>
              </div>
              <div style={{ ...BASE.ta, minHeight:60, padding:'10px 14px', color:COLOR.g5, fontSize:15, letterSpacing:2, wordBreak:'break-all', whiteSpace:'pre-wrap' }}>
                {output}
              </div>
            </div>
          )}

          {/* Auto brute */}
          {text && (
            <div>
              <Label>Авто-поиск (все простые методы)</Label>
              <div style={{ display:'flex', flexDirection:'column', gap:3, marginTop:8 }}>
                {brute.map(({ label, result }) => result && (
                  <div key={label} style={BASE.row}>
                    <span style={{ color:COLOR.g2, fontSize:10, minWidth:180, flexShrink:0 }}>{label}</span>
                    <span style={{ fontFamily:COLOR.mono, fontSize:13, color:COLOR.g5, letterSpacing:2, flex:1 }}>{result}</span>
                    <button style={{ ...BASE.btn, fontSize:9, padding:'3px 8px' }} onClick={()=>copy(result)}>⎘</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* ── BOOK CIPHER ── */}
      {tab === 'book' && (
        <>
          <div style={{ fontSize:10, opacity:0.4, lineHeight:1.7 }}>
            Книжный шифр: числа указывают на слова в эталонном тексте.
            Введите индексы через пробел или запятую (1-based номера слов).
          </div>
          <div>
            <Label>Эталонный текст (книга / страница)</Label>
            <textarea style={{ ...BASE.ta, height:100, marginTop:6 }} value={bookRef} onChange={e=>setBookRef(e.target.value)} placeholder="Вставьте текст-ключ…" />
            <div style={{ fontSize:10, opacity:0.3, marginTop:4 }}>{bookRef.split(/\s+/).filter(Boolean).length} слов</div>
          </div>
          <div>
            <Label>Индексы слов</Label>
            <input style={{ ...BASE.ta, minHeight:'unset', height:36, marginTop:6 }} value={bookIdx} onChange={e=>setBookIdx(e.target.value)} placeholder="1 5 12 3 8 22 …" />
          </div>
          {bookOutput && (
            <div>
              <Label>Результат</Label>
              <div style={{ ...BASE.ta, minHeight:60, padding:'10px 14px', color:COLOR.g5, marginTop:6, wordBreak:'break-all', whiteSpace:'pre-wrap' }}>
                {bookOutput}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
