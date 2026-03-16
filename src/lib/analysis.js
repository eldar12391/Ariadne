// ── Hash pattern identification ────────────────────────────────────────────────

export const HASH_PATTERNS = [
  { name: 'MD5',     regex: /^[a-f0-9]{32}$/i },
  { name: 'SHA-1',   regex: /^[a-f0-9]{40}$/i },
  { name: 'SHA-256', regex: /^[a-f0-9]{64}$/i },
  { name: 'SHA-512', regex: /^[a-f0-9]{128}$/i },
  { name: 'Base64',  regex: /^[A-Za-z0-9+/]{4,}={0,2}$/ },
  { name: 'Bcrypt',  regex: /^\$2[aby]?\$\d{2}\$.{53}$/ },
  { name: 'JWT',     regex: /^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/ },
  { name: 'NTLM',    regex: /^[a-f0-9]{32}$/i },
  { name: 'MySQL4',  regex: /^[a-f0-9]{16}$/i },
]

export const identifyHash = (input) =>
  HASH_PATTERNS.filter(p => p.regex.test(input.trim()))

// ── Letter frequency analysis ──────────────────────────────────────────────────

/** English reference frequencies (%) */
export const EN_FREQ = {
  e:12.7, t:9.1, a:8.2, o:7.5, i:7.0, n:6.7, s:6.3, h:6.1,
  r:6.0,  d:4.3, l:4.0, c:2.8, u:2.8, m:2.4, w:2.4, f:2.2,
  g:2.0,  y:2.0, p:1.9, b:1.5, v:1.0, k:0.8, j:0.2, x:0.2,
  q:0.1,  z:0.1,
}

/**
 * Returns letter frequencies sorted by descending count.
 * @returns {{ char: string, count: number, pct: string }[]}
 */
export const freqAnalysis = (text) => {
  const letters = text.toLowerCase().replace(/[^a-z]/g, '')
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
