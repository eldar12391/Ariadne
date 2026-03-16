/**
 * ExifTool — reads EXIF/IPTC/XMP metadata from images.
 * Uses the exifr library (loaded from CDN via dynamic import).
 * Works entirely client-side.
 */
import { useState, useCallback, useEffect } from 'react'
import { DropZone } from '@/components/index.js'
import { BASE, COLOR } from '@/tokens.js'
import { t, getLang } from '@/i18n.js'

// Tags that are especially relevant for CTF/ARG investigations
const INTERESTING_TAGS = new Set([
  'UserComment','Comment','ImageDescription','Artist','Copyright',
  'Software','ProcessingSoftware','Make','Model',
  'GPSLatitude','GPSLongitude','GPSAltitude','GPSLatitudeRef','GPSLongitudeRef',
  'DateTimeOriginal','DateTime','CreateDate','ModifyDate',
  'DocumentName','HostComputer','XPComment','XPAuthor','XPTitle','XPKeywords',
  'Rating','RatingPercent',
  'ApplicationNotes','XMPToolkit',
])

const GPS_TAGS = new Set(['GPSLatitude','GPSLongitude','GPSLatitudeRef','GPSLongitudeRef','GPSAltitude'])

/** Flatten nested object to { key: value } pairs */
function flatten(obj, prefix = '') {
  const out = {}
  for (const [k, v] of Object.entries(obj ?? {})) {
    const key = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date)) {
      Object.assign(out, flatten(v, key))
    } else {
      out[key] = v
    }
  }
  return out
}

function formatValue(v) {
  if (v instanceof Date) return v.toISOString().replace('T', ' ').slice(0, 19)
  if (Array.isArray(v))  return v.join(', ')
  if (typeof v === 'object' && v !== null) return JSON.stringify(v)
  return String(v)
}

function Pill({ label, color }) {
  return (
    <span style={{
      fontSize: 9, letterSpacing: 1, padding: '2px 7px', borderRadius: 10,
      border: `1px solid ${color}`, color, marginLeft: 6, whiteSpace: 'nowrap',
    }}>{label}</span>
  )
}

export default function ExifTool() {
  const lang = getLang()
  const [file,    setFile]    = useState(null)
  const [tags,    setTags]    = useState(null)   // flat { key: val }
  const [error,   setError]   = useState('')
  const [tab,     setTab]     = useState('parsed')
  const [loading, setLoading] = useState(false)

  // Lazy-load exifr from CDN
  useEffect(() => {
    import('https://cdn.jsdelivr.net/npm/exifr/dist/full.esm.js')
      .then(() => {})
      .catch(() => setError('Не удалось загрузить модуль exifr. Проверьте соединение.'))
  }, [])

  const handleFile = useCallback(async (f) => {
    setFile(f); setTags(null); setError(''); setLoading(true)
    try {
      const exifr = await import('https://cdn.jsdelivr.net/npm/exifr/dist/full.esm.js')
      const raw = await exifr.parse(f, {
        tiff: true, exif: true, gps: true, icc: true,
        iptc: true, xmp: true, jfif: true,
        translateValues: true, reviveValues: true,
        sanitize: false, mergeOutput: false,
      })
      if (!raw) { setError(t('exif.no_data', lang)); setLoading(false); return }
      // flatten all segments
      const flat = {}
      for (const seg of Object.values(raw)) {
        if (seg && typeof seg === 'object') Object.assign(flat, flatten(seg))
      }
      setTags(flat)
    } catch (e) {
      setError('⚠ ' + (e.message || 'Ошибка чтения EXIF'))
    }
    setLoading(false)
  }, [lang])

  // GPS coords
  const lat  = tags?.GPSLatitude  != null ? Number(tags.GPSLatitude).toFixed(6)  : null
  const lon  = tags?.GPSLongitude != null ? Number(tags.GPSLongitude).toFixed(6) : null
  const latR = tags?.GPSLatitudeRef  === 'South' ? -1 : 1
  const lonR = tags?.GPSLongitudeRef === 'West'  ? -1 : 1
  const hasGPS = lat !== null && lon !== null

  const interesting = tags ? Object.entries(tags).filter(([k]) => INTERESTING_TAGS.has(k.split('.').pop())) : []
  const allEntries  = tags ? Object.entries(tags) : []

  const TABS = [
    { id: 'parsed', label: t('exif.parsed_tab', lang) },
    { id: 'raw',    label: t('exif.raw_tab', lang) },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <DropZone
        onFile={handleFile}
        file={file}
        accept="image/*"
        inputId="exif-file"
        hint={t('exif.drop', lang)}
        compact
      />

      {loading && (
        <div style={{ color: COLOR.g3, fontSize: 12, opacity: 0.7 }}>
          Читаем EXIF данные…
        </div>
      )}

      {error && (
        <div style={{ color: '#e07070', fontSize: 12, padding: '6px 10px',
          background: 'rgba(80,20,20,.3)', borderRadius: 4, border: '1px solid #5a2a2a' }}>
          {error}
        </div>
      )}

      {tags && (
        <>
          {/* GPS block */}
          {hasGPS && (
            <div style={{
              border: `1px solid ${COLOR.g2}`, borderRadius: 6,
              padding: '12px 16px', background: 'rgba(20,80,40,.18)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ color: COLOR.g4, fontWeight: 'bold', letterSpacing: 1 }}>
                  🌐 {t('exif.gps', lang)}
                </span>
              </div>
              <div style={{ fontFamily: COLOR.mono, fontSize: 13, color: COLOR.g5, marginBottom: 10 }}>
                {(latR * lat).toFixed(6)}°{latR > 0 ? 'N' : 'S'} &nbsp;
                {(lonR * lon).toFixed(6)}°{lonR > 0 ? 'E' : 'W'}
              </div>
              <a
                href={`https://www.openstreetmap.org/?mlat=${latR * lat}&mlon=${lonR * lon}&zoom=15`}
                target="_blank" rel="noreferrer"
                style={{
                  ...BASE.btn, textDecoration: 'none', display: 'inline-block',
                  fontSize: 11, color: COLOR.g4,
                }}
              >
                🗺 {t('exif.map_link', lang)}
              </a>
              &nbsp;
              <a
                href={`https://maps.google.com/?q=${latR * lat},${lonR * lon}`}
                target="_blank" rel="noreferrer"
                style={{
                  ...BASE.btn, textDecoration: 'none', display: 'inline-block',
                  fontSize: 11, color: COLOR.g4,
                }}
              >
                🌍 Google Maps
              </a>
            </div>
          )}

          {/* Tab bar */}
          <div style={{ display: 'flex', gap: 6, borderBottom: `1px solid ${COLOR.border}`, paddingBottom: 8 }}>
            {TABS.map(tb => (
              <button key={tb.id} onClick={() => setTab(tb.id)} style={{
                ...BASE.btn,
                background:  tab === tb.id ? 'rgba(58,140,90,.3)' : 'transparent',
                borderColor: tab === tb.id ? COLOR.g2 : COLOR.border2,
                color:       tab === tb.id ? COLOR.g5 : COLOR.dim,
              }}>
                {tb.label}
                {tb.id === 'raw' ? ` (${allEntries.length})` : ''}
              </button>
            ))}
          </div>

          {/* Parsed tab — interesting + all in groups */}
          {tab === 'parsed' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {interesting.length === 0 && (
                <div style={{ opacity: 0.3, fontSize: 12 }}>
                  {t('exif.no_data', lang)}
                </div>
              )}
              {interesting.map(([k, v]) => {
                const shortKey = k.split('.').pop()
                const isGps    = GPS_TAGS.has(shortKey)
                return (
                  <div key={k} style={{
                    display: 'flex', gap: 10, alignItems: 'flex-start',
                    padding: '8px 12px',
                    background: 'rgba(20,60,35,.25)',
                    border: `1px solid ${COLOR.g1}`,
                    borderRadius: 4,
                  }}>
                    <div style={{ minWidth: 150, flexShrink: 0 }}>
                      <span style={{ color: COLOR.g3, fontSize: 11, letterSpacing: 1 }}>{shortKey}</span>
                      {isGps && <Pill label="GPS" color={COLOR.g4} />}
                    </div>
                    <span style={{ fontFamily: COLOR.mono, fontSize: 12, color: COLOR.g5, wordBreak: 'break-all' }}>
                      {formatValue(v)}
                    </span>
                    <span style={{ marginLeft: 'auto', fontSize: 9, color: COLOR.g2, whiteSpace: 'nowrap' }}>
                      {t('exif.interesting', lang)}
                    </span>
                  </div>
                )
              })}
            </div>
          )}

          {/* Raw tab */}
          {tab === 'raw' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, maxHeight: 500, overflowY: 'auto' }}>
              {allEntries.map(([k, v]) => (
                <div key={k} style={BASE.row}>
                  <span style={{ fontSize: 11, color: COLOR.g2, minWidth: 180, flexShrink: 0, paddingTop: 1 }}>
                    {k.split('.').pop()}
                  </span>
                  <span style={{ fontSize: 10, color: COLOR.g1, minWidth: 60, flexShrink: 0, paddingTop: 1 }}>
                    {k.includes('.') ? k.split('.')[0] : ''}
                  </span>
                  <span style={{ fontFamily: COLOR.mono, fontSize: 12, color: COLOR.text, wordBreak: 'break-all' }}>
                    {formatValue(v)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
