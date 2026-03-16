/**
 * Ariadne — локализация (RU/EN)
 * Используй t('key') для получения строки на текущем языке.
 */

export const LANG_KEY = 'ariadne_lang'

export const getLang = () =>
  typeof localStorage !== 'undefined'
    ? (localStorage.getItem(LANG_KEY) || 'ru')
    : 'ru'

export const setLang = (l) => localStorage.setItem(LANG_KEY, l)

export const STRINGS = {
  // Sidebar
  'sidebar.subtitle':        { en: 'ARG TOOLKIT v0.2',       ru: 'ARG НАБОР v0.2' },
  'sidebar.search':          { en: 'search tools…',           ru: 'поиск инструментов…' },
  'sidebar.footer':          { en: 'Follow the thread.\nThe labyrinth yields.', ru: 'Следуй по нити.\nЛабиринт откроется.' },

  // Categories
  'cat.Encoding':            { en: 'Encoding',                ru: 'Кодирование' },
  'cat.Cipher':              { en: 'Cipher',                  ru: 'Шифры' },
  'cat.Image':               { en: 'Image',                   ru: 'Изображения' },
  'cat.Analysis':            { en: 'Analysis',                ru: 'Анализ' },
  'cat.Audio':               { en: 'Audio',                   ru: 'Аудио' },

  // Tool labels
  'tool.base64':             { en: 'Base64',                  ru: 'Base64' },
  'tool.hex':                { en: 'Hex',                     ru: 'Hex' },
  'tool.morse':              { en: 'Morse',                   ru: 'Морзе' },
  'tool.binary':             { en: 'Binary',                  ru: 'Двоичный' },
  'tool.layout':             { en: 'Layout Swap',             ru: 'Смена раскладки' },
  'tool.rot':                { en: 'ROT-N',                   ru: 'ROT-N' },
  'tool.atbash':             { en: 'Atbash',                  ru: 'Атбаш' },
  'tool.brute':              { en: 'Caesar Brute',            ru: 'Брутфорс Цезаря' },
  'tool.vigenere':           { en: 'Vigenère',                ru: 'Виженер' },
  'tool.playfair':           { en: 'Playfair',                ru: 'Плейфер' },
  'tool.bacon':              { en: 'Bacon',                   ru: 'Бэкон' },
  'tool.steg':               { en: 'Image Analyser',          ru: 'Анализ изображений' },
  'tool.qr':                 { en: 'QR Decoder',              ru: 'QR декодер' },
  'tool.exif':               { en: 'EXIF Viewer',             ru: 'EXIF Просмотр' },
  'tool.pngparse':           { en: 'File Parser',             ru: 'Парсер файлов' },
  'tool.hash':               { en: 'Hash ID',                 ru: 'Определение хеша' },
  'tool.multi':              { en: 'Multi-decode',            ru: 'Мультидекод' },
  'tool.freq':               { en: 'Freq. Analysis',          ru: 'Частотный анализ' },
  'tool.audio':              { en: 'Audio Analyser',          ru: 'Анализ аудио' },

  // Common UI
  'ui.encode':               { en: 'Encode',                  ru: 'Кодировать' },
  'ui.decode':               { en: 'Decode',                  ru: 'Декодировать' },
  'ui.input':                { en: 'Input',                   ru: 'Ввод' },
  'ui.output':               { en: 'Output',                  ru: 'Вывод' },
  'ui.copy':                 { en: '⎘ Copy',                  ru: '⎘ Копировать' },
  'ui.clear':                { en: 'Clear',                   ru: 'Очистить' },
  'ui.copied':               { en: 'Copied!',                 ru: 'Скопировано!' },
  'ui.drop_file':            { en: 'Drop file here',          ru: 'Перетащите файл сюда' },
  'ui.or_click':             { en: 'or click to browse',      ru: 'или нажмите для выбора' },
  'ui.encrypt':              { en: 'Encrypt',                 ru: 'Зашифровать' },
  'ui.decrypt':              { en: 'Decrypt',                 ru: 'Расшифровать' },
  'ui.key':                  { en: 'Key',                     ru: 'Ключ' },
  'ui.result':               { en: 'Result',                  ru: 'Результат' },
  'ui.error':                { en: 'Error',                   ru: 'Ошибка' },
  'ui.shift':                { en: 'Shift',                   ru: 'Сдвиг' },
  'ui.language':             { en: 'Language',                ru: 'Язык' },
  'ui.save':                 { en: '↓ Save',                  ru: '↓ Сохранить' },
  'ui.zoom':                 { en: 'Zoom',                    ru: 'Масштаб' },
  'ui.rescan':               { en: 'Re-scan',                 ru: 'Пересканировать' },
  'ui.min_len':              { en: 'Min length',              ru: 'Мин. длина' },
  'ui.nothing_found':        { en: '(nothing found)',         ru: '(ничего не найдено)' },
  'ui.coming_soon':          { en: 'Coming soon…',            ru: 'Скоро…' },

  // EXIF
  'exif.drop':               { en: 'Drop image or file — JPG, PNG, TIFF…', ru: 'Перетащите изображение — JPG, PNG, TIFF…' },
  'exif.no_data':            { en: 'No EXIF data found',      ru: 'EXIF данные не найдены' },
  'exif.gps':                { en: 'GPS Coordinates',         ru: 'GPS Координаты' },
  'exif.map_link':           { en: 'Open in Maps',            ru: 'Открыть на карте' },
  'exif.software':           { en: 'Software',                ru: 'Программа' },
  'exif.camera':             { en: 'Camera',                  ru: 'Камера' },
  'exif.date':               { en: 'Date/Time',               ru: 'Дата/Время' },
  'exif.interesting':        { en: '★ INTERESTING',           ru: '★ ВАЖНО' },
  'exif.raw_tab':            { en: 'Raw Tags',                ru: 'Все теги' },
  'exif.parsed_tab':         { en: 'Parsed',                  ru: 'Разобрано' },
  'exif.hidden':             { en: 'Hidden / Suspicious',     ru: 'Скрытое / Подозрительное' },
  'exif.comment':            { en: 'Comment',                 ru: 'Комментарий' },

  // Audio
  'audio.drop':              { en: 'Drop audio — WAV, MP3, OGG…', ru: 'Перетащите аудио — WAV, MP3, OGG…' },
  'audio.spectrogram':       { en: 'Spectrogram',             ru: 'Спектрограмма' },
  'audio.waveform':          { en: 'Waveform',                ru: 'Осциллограмма' },
  'audio.lsb':               { en: 'LSB Extract (WAV)',       ru: 'LSB извлечение (WAV)' },
  'audio.duration':          { en: 'Duration',                ru: 'Длительность' },
  'audio.sample_rate':       { en: 'Sample Rate',             ru: 'Частота дискретизации' },
  'audio.channels':          { en: 'Channels',                ru: 'Каналы' },

  // Freq
  'freq.placeholder':        { en: 'Paste ciphertext here…', ru: 'Вставьте зашифрованный текст…' },
  'freq.chi_sq':             { en: 'Chi² vs English',         ru: 'Хи² vs Английский' },
  'freq.chi_sq_ru':          { en: 'Chi² vs Russian',         ru: 'Хи² vs Русский' },

  // Playfair
  'playfair.key_hint':       { en: 'Keyword (e.g. MONARCHY)', ru: 'Ключевое слово (напр. MONARCHY)' },
  'playfair.mode_pad':       { en: 'Padding: X between doubles', ru: 'Дублеты заменяются на X' },

  // Bacon
  'bacon.hint':              { en: 'A=aaaaa … Z=bbbbb  (A/B or 0/1)', ru: 'A=aaaaa … Z=bbbbb  (A/B или 0/1)' },

  // New Cicada tools
  'tool.xor':                { en: 'XOR',                   ru: 'XOR' },
  'tool.railfence':          { en: 'Rail Fence',            ru: 'Изгородь' },
  'tool.transposition':      { en: 'Columnar',              ru: 'Столбчатая' },
  'tool.nullcipher':         { en: 'Null / Book Cipher',    ru: 'Нулевой / Книжный' },
  'tool.primes':             { en: 'Prime Tools',           ru: 'Простые числа' },
  'tool.runes':              { en: 'Runes / Gematria',      ru: 'Руны / Гематрия' },
  'cat.Cicada':              { en: 'Cicada 3301',           ru: 'Cicada 3301' },
}

/** Reactive helper — call inside components to get current lang */
export function t(key, lang) {
  const l = lang || getLang()
  return STRINGS[key]?.[l] ?? STRINGS[key]?.en ?? key
}
