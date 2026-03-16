/**
 * PrimeTool — Prime number utilities
 *
 * Adds guardrails for very large inputs so browser UI stays responsive.
 */
import { useMemo, useState } from 'react'
import { BASE, COLOR } from '@/tokens.js'
import Label from '@/components/Label.jsx'

const MAX_DIGITS_CHECK = 80
const MAX_DIGITS_HEAVY = 16
const MAX_DIGITS_FACTOR = 15

const TABS = ['check', 'factor', 'nth', 'range']
const TAB_LABELS = { check: 'Проверка', factor: 'Факторизация', nth: 'N-е простое', range: 'Диапазон' }

function modPow(base, exp, mod) {
  let result = 1n
  let b = base % mod
  let e = exp
  while (e > 0n) {
    if (e & 1n) result = (result * b) % mod
    b = (b * b) % mod
    e >>= 1n
  }
  return result
}

function isPrimeBigInt(n) {
  if (n < 2n) return false
  if (n === 2n || n === 3n) return true
  if (n % 2n === 0n) return false

  // Write n-1 as d * 2^s
  let d = n - 1n
  let s = 0n
  while ((d & 1n) === 0n) {
    d >>= 1n
    s++
  }

  // Deterministic for practical app ranges, fast for browser usage.
  const bases = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]
  for (const a0 of bases) {
    if (a0 >= n - 1n) continue
    const a = a0 % n
    let x = modPow(a, d, n)
    if (x === 1n || x === n - 1n) continue

    let witness = true
    for (let r = 1n; r < s; r++) {
      x = (x * x) % n
      if (x === n - 1n) {
        witness = false
        break
      }
    }
    if (witness) return false
  }
  return true
}

function nextPrimeLimited(n, maxSteps = 500000) {
  if (n < 2n) return 2n
  let p = n + 1n
  if (p % 2n === 0n) p++

  let steps = 0
  while (steps < maxSteps) {
    if (isPrimeBigInt(p)) return p
    p += 2n
    steps++
  }
  return null
}

function prevPrimeLimited(n, maxSteps = 500000) {
  if (n <= 2n) return null
  let p = n - 1n
  if (p % 2n === 0n) p--

  let steps = 0
  while (p >= 2n && steps < maxSteps) {
    if (isPrimeBigInt(p)) return p
    p -= 2n
    steps++
  }
  return null
}

function factorizeTrial(n) {
  if (n <= 1n) return []
  const factors = []
  let x = n

  while (x % 2n === 0n) {
    factors.push(2n)
    x /= 2n
  }

  let d = 3n
  while (d * d <= x) {
    while (x % d === 0n) {
      factors.push(d)
      x /= d
    }
    d += 2n
  }

  if (x > 1n) factors.push(x)
  return factors
}

function isPrimeInt(n) {
  if (n < 2) return false
  if (n === 2) return true
  if (n % 2 === 0) return false
  const lim = Math.floor(Math.sqrt(n))
  for (let i = 3; i <= lim; i += 2) {
    if (n % i === 0) return false
  }
  return true
}

function nthPrime(n) {
  if (n <= 0) return null
  let count = 0
  let num = 1
  while (count < n) {
    num++
    if (isPrimeInt(num)) count++
  }
  return num
}

function primesInRange(from, to) {
  const lo = Math.max(2, Math.min(from, to))
  const hi = Math.max(from, to)
  const limit = Math.min(hi, lo + 10000)
  const out = []

  for (let i = lo; i <= limit; i++) {
    if (isPrimeInt(i)) out.push(i)
    if (out.length >= 400) break
  }
  return out
}

export default function PrimeTool() {
  const [tab, setTab] = useState('check')
  const [numStr, setNumStr] = useState('3301')
  const [nth, setNth] = useState(1000)
  const [from, setFrom] = useState(3000)
  const [to, setTo] = useState(3400)

  const cleanNum = numStr.replace(/^0+(?=\d)/, '')
  const digits = cleanNum.length
  const numBig = cleanNum ? BigInt(cleanNum) : 0n

  const checkData = useMemo(() => {
    if (!cleanNum || numBig < 2n) return null

    if (digits > MAX_DIGITS_CHECK) {
      return {
        prime: null,
        next: null,
        prev: null,
        info: 'Слишком длинное число для проверки в браузере. Уменьши до 80 цифр.',
      }
    }

    const prime = isPrimeBigInt(numBig)
    if (digits > MAX_DIGITS_HEAVY) {
      return {
        prime,
        next: null,
        prev: null,
        info: 'Для больших чисел вычисление соседних простых отключено, чтобы интерфейс не зависал.',
      }
    }

    return {
      prime,
      next: nextPrimeLimited(numBig),
      prev: prevPrimeLimited(numBig),
      info: '',
    }
  }, [cleanNum, numBig, digits])

  const factorData = useMemo(() => {
    if (!cleanNum || numBig < 2n) return { factors: [], groups: {}, error: '' }

    if (digits > MAX_DIGITS_FACTOR) {
      return {
        factors: [],
        groups: {},
        error: 'Число слишком большое для факторизации в браузере. Лимит: 15 цифр.',
      }
    }

    const factors = factorizeTrial(numBig)
    const groups = factors.reduce((acc, f) => {
      const k = f.toString()
      acc[k] = (acc[k] || 0) + 1
      return acc
    }, {})

    return { factors, groups, error: '' }
  }, [cleanNum, numBig, digits])

  const nthResult = useMemo(() => {
    if (nth < 1 || nth > 10000) return null
    return nthPrime(nth)
  }, [nth])

  const rangeResult = useMemo(() => primesInRange(from, to), [from, to])

  const tabBtn = (id) => (
    <button
      key={id}
      onClick={() => setTab(id)}
      style={{
        ...BASE.btn,
        fontSize: 12,
        background: tab === id ? 'rgba(58,140,90,.3)' : 'transparent',
        borderColor: tab === id ? COLOR.g2 : COLOR.border2,
        color: tab === id ? COLOR.g5 : COLOR.dim,
      }}
    >
      {TAB_LABELS[id]}
    </button>
  )

  const numberInput = (
    <input
      style={{ ...BASE.ta, minHeight: 'unset', height: 48, marginTop: 6, fontSize: 20, letterSpacing: 2 }}
      value={numStr}
      onChange={e => setNumStr(e.target.value.replace(/[^0-9]/g, ''))}
      placeholder="3301"
    />
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 12, opacity: 0.55, lineHeight: 1.7, borderLeft: `2px solid ${COLOR.g0}`, paddingLeft: 12 }}>
        Cicada 3301 использовала простые числа повсюду: 3301 — простое.
        Gematria Primus присваивает каждой руне простое число.
      </div>

      <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
        {TABS.map(tabBtn)}
      </div>

      {tab === 'check' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div>
            <Label>Число</Label>
            {numberInput}
          </div>

          {checkData && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                {[
                  { label: 'Статус', val: checkData.prime === null ? '—' : checkData.prime ? '✓ ПРОСТОЕ' : '✗ Составное', hi: checkData.prime === true },
                  { label: 'Следующее простое', val: checkData.next ? checkData.next.toString() : '—' },
                  { label: 'Предыдущее простое', val: checkData.prev ? checkData.prev.toString() : '—' },
                ].map(({ label, val, hi }) => (
                  <div
                    key={label}
                    style={{
                      padding: '11px 14px',
                      background: hi ? 'rgba(30,80,50,.4)' : 'rgba(10,30,18,.5)',
                      border: `1px solid ${hi ? COLOR.g2 : COLOR.border}`,
                      borderRadius: 4,
                    }}
                  >
                    <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: 1.5, marginBottom: 6 }}>{label}</div>
                    <div style={{ fontSize: 16, color: hi ? COLOR.g5 : COLOR.g3, fontFamily: COLOR.mono, wordBreak: 'break-all' }}>{val}</div>
                  </div>
                ))}
              </div>

              {checkData.info && (
                <div style={{ fontSize: 12, color: COLOR.g3, padding: '8px 12px', background: 'rgba(20,60,35,.28)', borderRadius: 4, border: `1px solid ${COLOR.g1}` }}>
                  {checkData.info}
                </div>
              )}
            </>
          )}

          {cleanNum === '3301' && (
            <div style={{ fontSize: 12, color: COLOR.g3, padding: '8px 12px', background: 'rgba(30,80,50,.3)', borderRadius: 4, border: `1px solid ${COLOR.g1}` }}>
              ★ 3301 — это 455-е простое число.
            </div>
          )}
        </div>
      )}

      {tab === 'factor' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div>
            <Label>Число для факторизации</Label>
            {numberInput}
          </div>

          {factorData.error && (
            <div style={{ color: '#e07070', fontSize: 12, padding: '8px 12px', background: 'rgba(80,20,20,.3)', borderRadius: 4, border: '1px solid #5a2a2a' }}>
              {factorData.error}
            </div>
          )}

          {!factorData.error && cleanNum && numBig >= 2n && (
            <>
              <div>
                <Label>Простые множители</Label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {Object.entries(factorData.groups).map(([f, cnt]) => (
                    <div
                      key={f}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 4,
                        background: 'rgba(30,80,50,.3)',
                        border: `1px solid ${COLOR.g2}`,
                        color: COLOR.g5,
                        fontFamily: COLOR.mono,
                        fontSize: 15,
                      }}
                    >
                      {f}{cnt > 1 ? <sup style={{ fontSize: 10, color: COLOR.g3 }}>{cnt}</sup> : ''}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ fontFamily: COLOR.mono, fontSize: 13, color: COLOR.text, padding: '8px 12px', background: 'rgba(10,30,18,.4)', borderRadius: 4 }}>
                {cleanNum} = {Object.entries(factorData.groups).map(([f, cnt]) => (cnt > 1 ? `${f}^${cnt}` : f)).join(' × ')}
              </div>
            </>
          )}
        </div>
      )}

      {tab === 'nth' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <Label>N =</Label>
            <input
              type="number"
              min={1}
              max={10000}
              value={nth}
              onChange={e => setNth(Math.min(10000, Math.max(1, Number(e.target.value))))}
              style={{ ...BASE.numInput, width: 92, fontSize: 17 }}
            />
          </div>

          {nthResult && (
            <div style={{ padding: '16px 20px', background: 'rgba(20,70,40,.3)', border: `1px solid ${COLOR.g2}`, borderRadius: 6 }}>
              <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 6 }}>p({nth}) =</div>
              <div style={{ fontSize: 30, color: COLOR.g5, fontFamily: COLOR.mono, letterSpacing: 2 }}>{nthResult}</div>
            </div>
          )}

          <div>
            <Label>Примечательные простые Cicada</Label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 8 }}>
              {[
                [455, 3301, 'Имя Cicada'],
                [168, 997, '168-е простое'],
                [1, 2, 'Первое простое'],
                [500, 3571, '500-е простое'],
              ].map(([n, p, note]) => (
                <div key={p} style={{ ...BASE.row, cursor: 'pointer' }} onClick={() => { setNth(n); setTab('nth') }}>
                  <span style={{ color: COLOR.g2, minWidth: 30, fontSize: 11 }}>p({n})</span>
                  <span style={{ color: COLOR.g5, fontFamily: COLOR.mono, fontSize: 13 }}>{p}</span>
                  <span style={{ color: COLOR.g1, fontSize: 10, marginLeft: 'auto' }}>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'range' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <Label>От</Label>
              <input
                type="number"
                value={from}
                min={0}
                onChange={e => setFrom(Number(e.target.value))}
                style={{ ...BASE.numInput, width: 90 }}
              />
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <Label>До</Label>
              <input
                type="number"
                value={to}
                min={from + 1}
                onChange={e => setTo(Number(e.target.value))}
                style={{ ...BASE.numInput, width: 90 }}
              />
            </div>
            <span style={{ fontSize: 11, opacity: 0.5 }}>{rangeResult.length} простых</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, maxHeight: 340, overflowY: 'auto', padding: '8px', background: 'rgba(10,30,18,.4)', borderRadius: 4, border: `1px solid ${COLOR.border}` }}>
            {rangeResult.map(p => (
              <span
                key={p}
                style={{
                  padding: '5px 10px',
                  borderRadius: 3,
                  background: 'rgba(30,80,50,.3)',
                  border: `1px solid ${COLOR.border2}`,
                  color: COLOR.g5,
                  fontFamily: COLOR.mono,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
                onClick={() => { setNumStr(String(p)); setTab('check') }}
              >
                {p}
              </span>
            ))}
          </div>

          <div style={{ fontSize: 11, opacity: 0.45 }}>
            Диапазон автоматически ограничивается 10 000 числами и 400 результатами для стабильной работы.
          </div>
        </div>
      )}
    </div>
  )
}
