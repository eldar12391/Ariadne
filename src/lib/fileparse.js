/** PNG signature bytes */
const PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10]

/** Returns true if the Uint8Array starts with the PNG signature */
export const isPng = (bytes) => PNG_SIG.every((b, i) => bytes[i] === b)

/**
 * Parse PNG chunks from a raw byte array.
 * Each chunk: { type, len, crc, data, text }
 */
export const parsePngChunks = (bytes) => {
  const chunks = []
  const view   = new DataView(bytes.buffer)
  let i = 8 // skip 8-byte signature

  while (i < bytes.length - 8) {
    const len  = view.getUint32(i); i += 4
    const type = String.fromCharCode(bytes[i], bytes[i+1], bytes[i+2], bytes[i+3]); i += 4
    const data = bytes.slice(i, i + len); i += len
    const crc  = view.getUint32(i).toString(16).padStart(8, '0'); i += 4

    let text = ''
    try {
      text = new TextDecoder('utf-8', { fatal: false }).decode(data)
    } catch (_err) {
      text = ''
    }

    chunks.push({ type, len, crc, data, text })
  }
  return chunks
}

/**
 * Chunk types that often carry hidden or interesting data in ARG/CTF contexts.
 */
export const INTERESTING_CHUNKS = new Set([
  'tEXt', 'zTXt', 'iTXt', 'eXIf', 'gAMA',
  'pHYs', 'tIME', 'iCCP', 'cHRM', 'sPLT',
])

/**
 * Extract printable ASCII strings from a binary buffer (like Unix `strings`).
 * @param {Uint8Array} bytes
 * @param {number}     minLen  minimum run length to keep
 */
export const extractStrings = (bytes, minLen = 4) => {
  const results = []
  let current = ''
  for (const b of bytes) {
    if (b >= 0x20 && b <= 0x7e) {
      current += String.fromCharCode(b)
    } else {
      if (current.length >= minLen) results.push(current)
      current = ''
    }
  }
  if (current.length >= minLen) results.push(current)
  return results.sort((a, b) => b.length - a.length)
}

/**
 * Generate a hex + ASCII dump (like `xxd`) for the first `limit` bytes.
 */
export const hexDump = (bytes, limit = 256) => {
  const slice = bytes.slice(0, limit)
  const lines = []
  for (let i = 0; i < slice.length; i += 16) {
    const row   = slice.slice(i, i + 16)
    const hex   = Array.from(row).map(b => b.toString(16).padStart(2, '0')).join(' ')
    const ascii = Array.from(row).map(b => (b >= 32 && b <= 126) ? String.fromCharCode(b) : '.').join('')
    lines.push(`${i.toString(16).padStart(4, '0')}  ${hex.padEnd(48)}  ${ascii}`)
  }
  return lines.join('\n')
}
