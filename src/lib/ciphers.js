// ── Alphabets ──────────────────────────────────────────────────────────────────
export const ALPHABETS = {
  latin:   { lower: 'abcdefghijklmnopqrstuvwxyz',          upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  russian: { lower: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя', upper: 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ' },
}

// ── ROT-N (multi-language) ─────────────────────────────────────────────────────
export const rotStr = (str, n, lang = 'latin') => {
  const { lower, upper } = ALPHABETS[lang] ?? ALPHABETS.latin
  const size = lower.length
  return str.split('').map(ch => {
    const li = lower.indexOf(ch)
    if (li !== -1) return lower[(li + n % size + size) % size]
    const ui = upper.indexOf(ch)
    if (ui !== -1) return upper[(ui + n % size + size) % size]
    return ch
  }).join('')
}

// ── Caesar brute force ─────────────────────────────────────────────────────────
export const caesarBrute = (str, lang = 'latin') => {
  const size = ALPHABETS[lang]?.lower.length ?? 26
  return Array.from({ length: size - 1 }, (_, i) => ({
    shift: i + 1,
    text:  rotStr(str, i + 1, lang),
  }))
}

// ── Atbash ─────────────────────────────────────────────────────────────────────
export const atbash = (str) => {
  const sets = [
    'abcdefghijklmnopqrstuvwxyz',
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    'абвгдеёжзийклмнопрстуфхцчшщъыьэюя',
    'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',
  ]
  return str.split('').map(ch => {
    for (const alpha of sets) {
      const i = alpha.indexOf(ch)
      if (i !== -1) return alpha[alpha.length - 1 - i]
    }
    return ch
  }).join('')
}

// ── Vigenère ───────────────────────────────────────────────────────────────────
const vigenereShift = (text, key, decrypt = false) => {
  if (!key) return text
  const k = key.toUpperCase().replace(/[^A-Z]/g, '')
  if (!k) return text
  let ki = 0
  return text.split('').map(ch => {
    const upper = ch.toUpperCase()
    if (upper >= 'A' && upper <= 'Z') {
      const shift = k.charCodeAt(ki++ % k.length) - 65
      const base  = ch <= 'Z' ? 65 : 97
      const dir   = decrypt ? -shift + 26 : shift
      return String.fromCharCode((ch.charCodeAt(0) - base + dir) % 26 + base)
    }
    return ch
  }).join('')
}

export const vigenereEncode = (text, key) => vigenereShift(text, key, false)
export const vigenereDecode = (text, key) => vigenereShift(text, key, true)
