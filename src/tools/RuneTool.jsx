/**
 * RuneTool — Elder Futhark runes + Gematria Primus
 *
 * Gematria Primus is the cipher used throughout Cicada 3301's Liber Primus.
 * Each Anglo-Saxon rune is assigned a prime number value.
 * The text of Liber Primus is written in runes using this cipher.
 *
 * Reference: https://uncovering-cicada.fandom.com/wiki/Gematria_Primus
 */
import { useState } from 'react'
import { BASE, COLOR } from '@/tokens.js'
import Label from '@/components/Label.jsx'

// ── Gematria Primus table ─────────────────────────────────────────────────────
// { rune, name, transliteration, prime, latin }
export const RUNES = [
  { rune: 'ᚠ', name: 'Fehu',    latin: 'F',    prime: 2   },
  { rune: 'ᚢ', name: 'Uruz',    latin: 'U',    prime: 3   },
  { rune: 'ᚦ', name: 'Thurisaz',latin: 'TH',   prime: 5   },
  { rune: 'ᚩ', name: 'Os',      latin: 'O',    prime: 7   },
  { rune: 'ᚱ', name: 'Rad',     latin: 'R',    prime: 11  },
  { rune: 'ᚳ', name: 'Cen',     latin: 'K',    prime: 13  },
  { rune: 'ᚷ', name: 'Geofu',   latin: 'G',    prime: 17  },
  { rune: 'ᚹ', name: 'Wynn',    latin: 'W',    prime: 19  },
  { rune: 'ᚻ', name: 'Hagl',    latin: 'H',    prime: 23  },
  { rune: 'ᚾ', name: 'Nyd',     latin: 'N',    prime: 29  },
  { rune: 'ᛁ', name: 'Is',      latin: 'I',    prime: 31  },
  { rune: 'ᛄ', name: 'Ger',     latin: 'J',    prime: 37  },
  { rune: 'ᛇ', name: 'Eoh',     latin: 'EO',   prime: 41  },
  { rune: 'ᛈ', name: 'Peorth',  latin: 'P',    prime: 43  },
  { rune: 'ᛉ', name: 'Eolh',    latin: 'X',    prime: 47  },
  { rune: 'ᛋ', name: 'Sigel',   latin: 'S',    prime: 53  },
  { rune: 'ᛏ', name: 'Tir',     latin: 'T',    prime: 59  },
  { rune: 'ᛒ', name: 'Beorc',   latin: 'B',    prime: 61  },
  { rune: 'ᛖ', name: 'Eh',      latin: 'E',    prime: 67  },
  { rune: 'ᛗ', name: 'Man',     latin: 'M',    prime: 71  },
  { rune: 'ᛚ', name: 'Lagu',    latin: 'L',    prime: 73  },
  { rune: 'ᛜ', name: 'Ing',     latin: 'ING',  prime: 79  },
  { rune: 'ᛞ', name: 'Daeg',    latin: 'D',    prime: 83  },
  { rune: 'ᛟ', name: 'Ethel',   latin: 'OE',   prime: 89  },
  { rune: 'ᚪ', name: 'Ac',      latin: 'A',    prime: 97  },
  { rune: 'ᚫ', name: 'Aesc',    latin: 'AE',   prime: 101 },
  { rune: 'ᚣ', name: 'Yr',      latin: 'Y',    prime: 103 },
  { rune: 'ᛡ', name: 'Ior',     latin: 'IO',   prime: 107 },
  { rune: 'ᛠ', name: 'Ear',     latin: 'EAR',  prime: 109 },
]

// Build lookup maps
const LATIN_TO_RUNE  = {}
const RUNE_TO_LATIN  = {}
const PRIME_TO_RUNE  = {}

for (const r of RUNES) {
  RUNE_TO_LATIN[r.rune] = r.latin
  PRIME_TO_RUNE[r.prime] = r
  // map each latin char variant
  for (const ch of r.latin.split('')) {
    if (!LATIN_TO_RUNE[ch]) LATIN_TO_RUNE[ch] = r
  }
  // special: C→K rune, Z→S rune, V→U rune
}
LATIN_TO_RUNE['C'] = RUNES.find(r => r.latin === 'K')
LATIN_TO_RUNE['Z'] = RUNES.find(r => r.latin === 'S')
LATIN_TO_RUNE['V'] = RUNES.find(r => r.latin === 'U')
LATIN_TO_RUNE['Q'] = RUNES.find(r => r.latin === 'K')

function latinToRunes(text) {
  const upper = text.toUpperCase()
  let out = ''
  let i = 0
  while (i < upper.length) {
    // try digraphs first
    const di = upper.slice(i, i + 3)
    const d2 = upper.slice(i, i + 2)
    if (di === 'EAR' && LATIN_TO_RUNE['EAR']) { out += RUNES.find(r=>r.latin==='EAR').rune; i += 3 }
    else if (d2 === 'TH' && LATIN_TO_RUNE['T']) { out += RUNES.find(r=>r.latin==='TH').rune; i += 2 }
    else if (d2 === 'EO') { out += RUNES.find(r=>r.latin==='EO').rune; i += 2 }
    else if (d2 === 'AE') { out += RUNES.find(r=>r.latin==='AE').rune; i += 2 }
    else if (d2 === 'IO') { out += RUNES.find(r=>r.latin==='IO').rune; i += 2 }
    else if (d2 === 'ING' && upper[i+2] === 'G') { out += RUNES.find(r=>r.latin==='ING').rune; i += 3 }
    else if (d2 === 'OE') { out += RUNES.find(r=>r.latin==='OE').rune; i += 2 }
    else {
      const ch = upper[i]
      const r = LATIN_TO_RUNE[ch]
      if (r) out += r.rune
      else out += ch
      i++
    }
  }
  return out
}

function runesToLatin(text) {
  return text.split('').map(ch => {
    const r = RUNE_TO_LATIN[ch]
    if (r) return r
    return ch
  }).join('')
}

function textToGematria(text) {
  // sum of prime values for each rune
  let total = 0
  const breakdown = []
  for (const ch of text) {
    const r = RUNES.find(x => x.rune === ch)
    if (r) { total += r.prime; breakdown.push(`${ch}=${r.prime}`) }
    else if (ch.match(/[a-zA-Z]/)) {
      const ru = LATIN_TO_RUNE[ch.toUpperCase()]
      if (ru) { total += ru.prime; breakdown.push(`${ch}=${ru.prime}`) }
    }
  }
  return { total, breakdown }
}

// ── Component ─────────────────────────────────────────────────────────────────
const MODES = ['latin→runes', 'runes→latin', 'gematria']
const MODE_LABELS = { 'latin→runes': 'Латиница → Руны', 'runes→latin': 'Руны → Латиница', 'gematria': 'Gematria Primus' }

export default function RuneTool() {
  const [input, setInput] = useState('')
  const [mode,  setMode]  = useState('latin→runes')
  const [copied, setCopied] = useState(false)

  let output = ''
  let gematria = null

  if (mode === 'latin→runes')  output = latinToRunes(input)
  else if (mode === 'runes→latin') output = runesToLatin(input)
  else if (mode === 'gematria') {
    gematria = textToGematria(input)
    output = String(gematria.total)
  }

  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),1200) }

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

      {/* Mode selector */}
      <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
        {MODES.map(m => (
          <button key={m} onClick={() => setMode(m)} style={{
            ...BASE.btn,
            background:  mode===m ? 'rgba(58,140,90,.3)' : 'rgba(10,30,18,.4)',
            borderColor: mode===m ? COLOR.g2 : COLOR.border2,
            color:       mode===m ? COLOR.g5 : COLOR.dim,
            fontSize: 11,
          }}>{MODE_LABELS[m]}</button>
        ))}
      </div>

      {/* Cicada context */}
      <div style={{ fontSize:10, opacity:0.4, lineHeight:1.7, borderLeft:`2px solid ${COLOR.g0}`, paddingLeft:10 }}>
        Gematria Primus — шифр Cicada 3301. Liber Primus написан рунами Elder Futhark.
        Каждой руне соответствует простое число. «3301» — сумма рун в имени Цицады.
      </div>

      {/* Input */}
      <div>
        <Label>Ввод {mode === 'gematria' ? '(руны или латиница)' : ''}</Label>
        <textarea
          style={{ ...BASE.ta, marginTop:6, fontSize: mode==='latin→runes'||mode==='gematria'?13:18 }}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={mode==='runes→latin' ? 'ᚠᛖᚻᚹᛚᛉ…' : mode==='gematria' ? 'ᚳᛁᚳᚪᛞᚪ или CICADA' : 'HELLO WORLD'}
        />
      </div>

      {/* Output */}
      <div>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
          <Label>Результат</Label>
          <button style={{ ...BASE.btn, marginLeft:'auto', fontSize:10 }} onClick={copy}>
            {copied ? 'Скопировано!' : '⎘ Копировать'}
          </button>
        </div>
        <div style={{
          ...BASE.ta, minHeight:80, padding:'10px 12px', color:COLOR.g5,
          display:'flex', alignItems:'flex-start', wordBreak:'break-all',
          whiteSpace:'pre-wrap', fontSize: mode==='runes→latin'?13:20,
          lineHeight:1.7,
        }}>
          {output || <span style={{ opacity:0.3, fontSize:13 }}>—</span>}
        </div>
      </div>

      {/* Gematria breakdown */}
      {mode==='gematria' && gematria && gematria.breakdown.length > 0 && (
        <div>
          <Label>Разбор (сумма простых чисел)</Label>
          <div style={{ ...BASE.ta, minHeight:40, marginTop:6, padding:'8px 12px', fontSize:11, color:COLOR.text, whiteSpace:'pre-wrap', wordBreak:'break-all' }}>
            {gematria.breakdown.join(' + ')} = <span style={{ color:COLOR.g4, fontWeight:'bold' }}>{gematria.total}</span>
          </div>
        </div>
      )}

      {/* Reference table */}
      <div>
        <Label>Таблица рун / Gematria Primus</Label>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))', gap:4, marginTop:8, maxHeight:260, overflowY:'auto' }}>
          {RUNES.map(r => (
            <div key={r.rune} style={{
              display:'flex', justifyContent:'space-between', alignItems:'center',
              padding:'5px 8px',
              background:'rgba(10,30,18,.5)',
              border:`1px solid ${COLOR.border}`,
              borderRadius:3,
            }}>
              <span style={{ fontSize:20, color:COLOR.g4, minWidth:26 }}>{r.rune}</span>
              <span style={{ fontSize:10, color:COLOR.g3, flex:1, textAlign:'center' }}>{r.latin}</span>
              <span style={{ fontSize:10, color:COLOR.g2, minWidth:30, textAlign:'right' }}>{r.prime}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
