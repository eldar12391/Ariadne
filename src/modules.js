/**
 * Module registry — single source of truth.
 *
 * To add a new tool:
 *   1. Add an entry here
 *   2. Create src/tools/YourTool.jsx
 *   3. Register it in src/App.jsx TOOL_MAP
 *
 * labelKey — ключ из i18n.js (tool.<id>) для локализованного названия.
 */

export const MODULES = [
  // ── Encoding / Кодирование ────────────────────────────────────────────────
  { id: 'base64',   label: 'Base64',           labelKey: 'tool.base64',   icon: '⬡', category: 'Encoding' },
  { id: 'hex',      label: 'Hex',              labelKey: 'tool.hex',      icon: '◈', category: 'Encoding' },
  { id: 'morse',    label: 'Morse',            labelKey: 'tool.morse',    icon: '◉', category: 'Encoding' },
  { id: 'binary',   label: 'Binary',           labelKey: 'tool.binary',   icon: '◫', category: 'Encoding' },
  { id: 'layout',   label: 'Layout Swap',      labelKey: 'tool.layout',   icon: '⌨', category: 'Encoding' },

  // ── Cipher / Шифры ───────────────────────────────────────────────────────
  { id: 'rot',           label: 'ROT-N',              labelKey: 'tool.rot',           icon: '↻', category: 'Cipher' },
  { id: 'atbash',        label: 'Atbash',             labelKey: 'tool.atbash',        icon: '⇌', category: 'Cipher' },
  { id: 'brute',         label: 'Caesar Brute',       labelKey: 'tool.brute',         icon: '⚡', category: 'Cipher' },
  { id: 'vigenere',      label: 'Vigenère',           labelKey: 'tool.vigenere',      icon: '◬', category: 'Cipher' },
  { id: 'playfair',      label: 'Playfair',           labelKey: 'tool.playfair',      icon: '⊞', category: 'Cipher' },
  { id: 'bacon',         label: 'Bacon',              labelKey: 'tool.bacon',         icon: '⁝', category: 'Cipher' },
  { id: 'xor',           label: 'XOR',                labelKey: 'tool.xor',           icon: '⊕', category: 'Cipher' },
  { id: 'railfence',     label: 'Rail Fence',         labelKey: 'tool.railfence',     icon: '≡', category: 'Cipher' },
  { id: 'transposition', label: 'Columnar',           labelKey: 'tool.transposition', icon: '⊟', category: 'Cipher' },
  { id: 'nullcipher',    label: 'Null / Book Cipher', labelKey: 'tool.nullcipher',    icon: '∅', category: 'Cipher' },

  // ── Image / Изображения ───────────────────────────────────────────────────
  { id: 'steg',     label: 'Image Analyser',   labelKey: 'tool.steg',     icon: '◎', category: 'Image' },
  { id: 'qr',       label: 'QR Decoder',       labelKey: 'tool.qr',       icon: '▣', category: 'Image' },
  { id: 'exif',     label: 'EXIF Viewer',      labelKey: 'tool.exif',     icon: '📷', category: 'Image' },
  { id: 'pngparse', label: 'File Parser',      labelKey: 'tool.pngparse', icon: '⌗', category: 'Image' },

  // ── Audio / Аудио ────────────────────────────────────────────────────────
  { id: 'audio',    label: 'Audio Analyser',   labelKey: 'tool.audio',    icon: '♫', category: 'Audio' },

  // ── Analysis / Анализ ────────────────────────────────────────────────────
  { id: 'hash',     label: 'Hash ID',          labelKey: 'tool.hash',     icon: '≋', category: 'Analysis' },
  { id: 'multi',    label: 'Multi-decode',     labelKey: 'tool.multi',    icon: '⊛', category: 'Analysis' },
  { id: 'freq',     label: 'Freq. Analysis',   labelKey: 'tool.freq',     icon: '∿', category: 'Analysis' },
  { id: 'primes',   label: 'Prime Tools',      labelKey: 'tool.primes',   icon: 'ℙ', category: 'Analysis' },

  // ── Cicada 3301 ───────────────────────────────────────────────────────────
  { id: 'runes',    label: 'Runes / Gematria', labelKey: 'tool.runes',    icon: 'ᚠ', category: 'Cicada' },
]

export const CATEGORIES = [...new Set(MODULES.map(m => m.category))]
