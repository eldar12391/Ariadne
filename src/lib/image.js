// ── Channel helpers ────────────────────────────────────────────────────────────

/** Split flat RGBA Uint8ClampedArray into per-channel arrays */
export const splitChannels = (data) => {
  const n = data.length / 4
  const r = new Uint8ClampedArray(n)
  const g = new Uint8ClampedArray(n)
  const b = new Uint8ClampedArray(n)
  const a = new Uint8ClampedArray(n)
  for (let i = 0; i < n; i++) {
    r[i] = data[i * 4];     g[i] = data[i * 4 + 1]
    b[i] = data[i * 4 + 2]; a[i] = data[i * 4 + 3]
  }
  return { r, g, b, a }
}

/** Assemble per-channel arrays into an ImageData */
export const makeImageData = (r, g, b, a, width, height) => {
  const out = new Uint8ClampedArray(r.length * 4)
  for (let i = 0; i < r.length; i++) {
    out[i * 4] = r[i]; out[i * 4 + 1] = g[i]
    out[i * 4 + 2] = b[i]; out[i * 4 + 3] = a[i]
  }
  return new ImageData(out, width, height)
}

/** Extract one bit plane (0=LSB … 7=MSB) as a B&W Uint8ClampedArray */
export const bitPlane = (channel, plane) => {
  const out = new Uint8ClampedArray(channel.length)
  for (let i = 0; i < channel.length; i++) {
    out[i] = ((channel[i] >> plane) & 1) ? 255 : 0
  }
  return out
}

const opaque = (n) => new Uint8ClampedArray(n).fill(255)
const zeros  = (n) => new Uint8ClampedArray(n)

// ── Filter definitions ─────────────────────────────────────────────────────────

/** Human-readable filter list */
export const FILTERS = [
  { id: 'original',    label: 'Original' },
  { id: 'r_only',      label: 'Red channel' },
  { id: 'g_only',      label: 'Green channel' },
  { id: 'b_only',      label: 'Blue channel' },
  { id: 'grayscale',   label: 'Grayscale' },
  { id: 'invert',      label: 'Invert' },
  { id: 'hue',         label: 'Hue map' },
  { id: 'r_lsb',       label: 'R LSB plane' },
  { id: 'g_lsb',       label: 'G LSB plane' },
  { id: 'b_lsb',       label: 'B LSB plane' },
  { id: 'rg_lsb',      label: 'R+G LSB' },
  { id: 'all_lsb_bw',  label: 'All LSB (B&W)' },
  { id: 'all_lsb_rgb', label: 'RGB LSB color' },
  // per-channel bit planes 7→0
  ...['r', 'g', 'b'].flatMap(ch =>
    [7, 6, 5, 4, 3, 2, 1, 0].map(p => ({
      id:    `bit_${ch}_${p}`,
      label: `${ch.toUpperCase()} bit-${p}${p === 7 ? ' (MSB)' : p === 0 ? ' (LSB)' : ''}`,
    }))
  ),
]

/** Apply a named filter and return a new ImageData */
export const applyFilter = (id, channels, width, height, original) => {
  const { r, g, b } = channels
  const op   = opaque(r.length)
  const zero = zeros(r.length)

  // Helpers
  const bw   = (ch, plane = 0) => { const p = bitPlane(ch, plane); return makeImageData(p, p, p, op, width, height) }
  const gray = Uint8ClampedArray.from(r, (_, i) => Math.round(0.299 * r[i] + 0.587 * g[i] + 0.114 * b[i]))

  switch (id) {
    case 'original':    return original
    case 'r_only':      return makeImageData(r, zero, zero, op, width, height)
    case 'g_only':      return makeImageData(zero, g, zero, op, width, height)
    case 'b_only':      return makeImageData(zero, zero, b, op, width, height)
    case 'grayscale':   return makeImageData(gray, gray, gray, op, width, height)
    case 'invert':      return makeImageData(
      Uint8ClampedArray.from(r, v => 255 - v),
      Uint8ClampedArray.from(g, v => 255 - v),
      Uint8ClampedArray.from(b, v => 255 - v),
      op, width, height)
    case 'hue': {
      const hr = new Uint8ClampedArray(r.length)
      const hg = new Uint8ClampedArray(r.length)
      const hb = new Uint8ClampedArray(r.length)
      for (let i = 0; i < r.length; i++) {
        const rf = r[i] / 255, gf = g[i] / 255, bf = b[i] / 255
        const mx = Math.max(rf, gf, bf), mn = Math.min(rf, gf, bf), d = mx - mn
        let h = 0
        if (d > 0) {
          if (mx === rf)      h = ((gf - bf) / d) % 6
          else if (mx === gf) h = (bf - rf) / d + 2
          else                h = (rf - gf) / d + 4
          h = h / 6
        }
        hr[i] = Math.round(h * 255)
        hg[i] = Math.round((1 - h) * 255)
        hb[i] = 0
      }
      return makeImageData(hr, hg, hb, op, width, height)
    }
    case 'r_lsb':       return bw(r)
    case 'g_lsb':       return bw(g)
    case 'b_lsb':       return bw(b)
    case 'rg_lsb': {
      const lr = bitPlane(r, 0), lg = bitPlane(g, 0)
      const c  = Uint8ClampedArray.from(lr, (_, i) => lr[i] | lg[i])
      return makeImageData(c, c, c, op, width, height)
    }
    case 'all_lsb_bw': {
      const lr = bitPlane(r, 0), lg = bitPlane(g, 0), lb = bitPlane(b, 0)
      const c  = Uint8ClampedArray.from(lr, (_, i) => (lr[i] | lg[i] | lb[i]) ? 255 : 0)
      return makeImageData(c, c, c, op, width, height)
    }
    case 'all_lsb_rgb':
      return makeImageData(bitPlane(r, 0), bitPlane(g, 0), bitPlane(b, 0), op, width, height)
    default: {
      const m = id.match(/^bit_([rgb])_(\d)$/)
      if (m) return bw({ r, g, b }[m[1]], parseInt(m[2]))
      return original
    }
  }
}

// ── LSB text extractor ─────────────────────────────────────────────────────────

/**
 * Try to decode a hidden ASCII message from the LSB of selected channels.
 * @param {object}  channels - { r, g, b, a } Uint8ClampedArrays
 * @param {string}  order    - channel order string e.g. "rgb", "r", "gbr"
 */
export const extractLSBText = (channels, order = 'rgb') => {
  const map = { r: channels.r, g: channels.g, b: channels.b, a: channels.a }
  let bits = ''
  for (let i = 0; i < channels.r.length; i++) {
    for (const ch of order) bits += (map[ch][i] & 1)
  }
  let result = ''
  for (let i = 0; i + 7 < bits.length; i += 8) {
    const byte = parseInt(bits.slice(i, i + 8), 2)
    if (byte === 0) break
    result += String.fromCharCode(byte)
  }

  let safe = ''
  for (const ch of result) {
    const code = ch.charCodeAt(0)
    const isAllowed = (code >= 32 && code <= 126) || code === 9 || code === 10 || code === 13
    safe += isAllowed ? ch : '·'
  }
  return safe.trim()
}
