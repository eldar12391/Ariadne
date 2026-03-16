// ── Base64 ─────────────────────────────────────────────────────────────────────
export const b64Decode = (s) => { try { return atob(s) } catch { return '⚠ Invalid Base64' } }
export const b64Encode = (s) => { try { return btoa(unescape(encodeURIComponent(s))) } catch { return '⚠ Encode error' } }

// ── Hex ────────────────────────────────────────────────────────────────────────
export const hexEncode = (s) =>
  Array.from(s).map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ')

export const hexDecode = (h) => {
  try {
    return h.replace(/\s+/g, '').match(/.{1,2}/g)
      .map(b => String.fromCharCode(parseInt(b, 16))).join('')
  } catch { return '⚠ Invalid Hex' }
}

// ── Binary ─────────────────────────────────────────────────────────────────────
export const binEncode = (s) =>
  Array.from(s).map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ')

export const binDecode = (b) => {
  try {
    return b.trim().split(/\s+/).map(x => String.fromCharCode(parseInt(x, 2))).join('')
  } catch { return '⚠ Invalid Binary' }
}

// ── Morse ──────────────────────────────────────────────────────────────────────
const MORSE_TABLE = {
  A:'.-',  B:'-...', C:'-.-.',D:'-..',E:'.',   F:'..-.',G:'--.',H:'....',I:'..',
  J:'.---',K:'-.-',  L:'.-..',M:'--', N:'-.',  O:'---', P:'.--.',Q:'--.-',R:'.-.',
  S:'...', T:'-',    U:'..-', V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',
  '0':'-----','1':'.----','2':'..---','3':'...--','4':'....-',
  '5':'.....','6':'-....','7':'--...','8':'---..','9':'----.',
  ' ':'/',
}
const MORSE_REV = Object.fromEntries(Object.entries(MORSE_TABLE).map(([k, v]) => [v, k]))

export const morseEncode = (s) =>
  s.toUpperCase().split('').map(c => MORSE_TABLE[c] ?? '?').join(' ')

export const morseDecode = (s) =>
  s.split(' / ').map(w => w.split(' ').map(c => MORSE_REV[c] ?? '?').join('')).join(' ')

// ── URL ────────────────────────────────────────────────────────────────────────
export const urlDecode = (s) => { try { return decodeURIComponent(s) } catch { return '⚠ Invalid URL encoding' } }
