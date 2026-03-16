export const TOOL_FAQ = {
  base64: {
    en: [
      { q: 'Why does decode return gibberish?', a: 'Input is likely not valid Base64 or uses a different charset. Try trimming spaces/newlines first.' },
      { q: 'Can Base64 encrypt data?', a: 'No. Base64 only encodes bytes to text form and can be reversed instantly.' },
    ],
    ru: [
      { q: 'Почему декодирование дает кракозябры?', a: 'Скорее всего, это невалидный Base64 или другая кодировка. Убери лишние пробелы и переносы.' },
      { q: 'Base64 шифрует данные?', a: 'Нет. Это только кодирование представления байтов, без защиты.' },
    ],
  },
  hex: {
    en: [
      { q: 'Hex decode fails, why?', a: 'Hex length must be even and only contain 0-9/A-F.' },
      { q: 'Should I use spaces?', a: 'Spaces are usually ignored, but keep the sequence clean for best results.' },
    ],
    ru: [
      { q: 'Почему Hex не декодируется?', a: 'Длина должна быть четной, а символы только 0-9/A-F.' },
      { q: 'Можно вставлять пробелы?', a: 'Обычно да, но лучше держать строку максимально чистой.' },
    ],
  },
  morse: {
    en: [
      { q: 'How are letters separated?', a: 'Use spaces between letters and / between words.' },
      { q: 'Unknown symbols appear?', a: 'That means some tokens are not valid Morse patterns.' },
    ],
    ru: [
      { q: 'Как разделять буквы и слова?', a: 'Буквы через пробел, слова через /.' },
      { q: 'Почему появляются неизвестные символы?', a: 'Часть токенов не соответствует таблице Морзе.' },
    ],
  },
  binary: {
    en: [
      { q: 'Expected format for binary decode?', a: 'Use 8-bit groups, e.g. 01001000 01101001.' },
      { q: 'Mixed text and bits?', a: 'Clean the input first, only binary groups should remain.' },
    ],
    ru: [
      { q: 'Какой формат нужен для decode?', a: '8-битные группы, например 01001000 01101001.' },
      { q: 'Можно смешивать текст и биты?', a: 'Лучше очистить ввод: оставить только бинарные группы.' },
    ],
  },
  layout: {
    en: [
      { q: 'What does this tool do?', a: 'It fixes text typed in the wrong keyboard layout, e.g. ghbdtn -> привет.' },
      { q: 'Does it translate language meaning?', a: 'No, it only remaps key positions between EN and RU layouts.' },
    ],
    ru: [
      { q: 'Что делает этот инструмент?', a: 'Исправляет текст, набранный в неверной раскладке, например ghbdtn -> привет.' },
      { q: 'Это перевод по смыслу?', a: 'Нет, это только замена символов по позициям клавиш EN/RU.' },
    ],
  },
  rot: {
    en: [
      { q: 'Which alphabet should I choose?', a: 'Pick Latin for English text and Russian for Cyrillic text.' },
      { q: 'Shift over alphabet length?', a: 'The shift wraps around automatically.' },
    ],
    ru: [
      { q: 'Какой алфавит выбрать?', a: 'Latin для английского, Russian для кириллицы.' },
      { q: 'Что если сдвиг слишком большой?', a: 'Сдвиг автоматически берется по модулю длины алфавита.' },
    ],
  },
  atbash: {
    en: [
      { q: 'What is Atbash?', a: 'A mirror substitution: A<->Z, B<->Y and so on.' },
      { q: 'Can I decode with the same button?', a: 'Yes, Atbash is symmetric.' },
    ],
    ru: [
      { q: 'Что такое Атбаш?', a: 'Зеркальная подстановка: A<->Z, B<->Y и т.д.' },
      { q: 'Декодирование отдельной кнопкой нужно?', a: 'Нет, Атбаш симметричен.' },
    ],
  },
  brute: {
    en: [
      { q: 'How to pick the correct shift?', a: 'Look for readable words and plausible grammar in one variant.' },
      { q: 'Works for Russian text?', a: 'Yes, select the matching alphabet mode.' },
    ],
    ru: [
      { q: 'Как найти правильный сдвиг?', a: 'Ищи вариант с осмысленными словами и нормальной грамматикой.' },
      { q: 'Работает для русского?', a: 'Да, выбери нужный алфавит.' },
    ],
  },
  vigenere: {
    en: [
      { q: 'Why result looks wrong?', a: 'Key language/alphabet must match the ciphertext alphabet.' },
      { q: 'Can key contain spaces?', a: 'Usually no, use plain letters only.' },
    ],
    ru: [
      { q: 'Почему результат странный?', a: 'Алфавит ключа должен совпадать с алфавитом шифротекста.' },
      { q: 'Можно ключ с пробелами?', a: 'Лучше без пробелов, только буквы.' },
    ],
  },
  playfair: {
    en: [
      { q: 'Why letters are modified?', a: 'Playfair normalizes text into digraph pairs and may insert padding.' },
      { q: 'Can I use J?', a: 'Most Playfair variants merge I/J in one cell.' },
    ],
    ru: [
      { q: 'Почему текст меняется перед шифрованием?', a: 'Playfair работает биграммами и вставляет служебные символы.' },
      { q: 'Что с буквой J?', a: 'В классическом варианте I и J объединяются.' },
    ],
  },
  bacon: {
    en: [
      { q: 'What alphabets are accepted?', a: 'Usually A/B patterns or 0/1 patterns in groups of five.' },
      { q: 'Decoding gives noise?', a: 'Check grouping and normalize separators.' },
    ],
    ru: [
      { q: 'Какой формат нужен?', a: 'Обычно группы по 5 символов A/B или 0/1.' },
      { q: 'Почему декодер шумит?', a: 'Проверь разбиение на группы и разделители.' },
    ],
  },
  xor: {
    en: [
      { q: 'Text or hex mode?', a: 'Use hex mode for byte-precise CTF payloads.' },
      { q: 'Single-byte brute meaning?', a: 'It tries all 256 1-byte keys and ranks by readability.' },
    ],
    ru: [
      { q: 'Когда использовать text/hex?', a: 'Для точного байтового анализа в CTF лучше hex.' },
      { q: 'Что делает single-byte brute?', a: 'Пробует 256 однобайтовых ключей и сортирует по читаемости.' },
    ],
  },
  railfence: {
    en: [
      { q: 'How many rails should I try?', a: '2-8 rails are most common in challenge tasks.' },
      { q: 'Why brute-force output is long?', a: 'It shows many candidates; scan for meaningful words.' },
    ],
    ru: [
      { q: 'Сколько рельс обычно проверять?', a: 'Чаще всего 2-8 в CTF/ARG задачах.' },
      { q: 'Почему много вариантов?', a: 'Это перебор кандидатов, ищи осмысленный текст.' },
    ],
  },
  transposition: {
    en: [
      { q: 'Key seems invalid?', a: 'Columnar transposition keys should be consistent and unique where required.' },
      { q: 'How to validate result?', a: 'Use language frequency and known crib words.' },
    ],
    ru: [
      { q: 'Почему ключ не подходит?', a: 'Для столбчатой транспозиции ключ должен быть корректным и однозначным.' },
      { q: 'Как проверить результат?', a: 'Смотри частотность и ищи известные фразы-crib.' },
    ],
  },
  nullcipher: {
    en: [
      { q: 'What is a null/book cipher?', a: 'Hidden text is extracted by a position rule (every nth char/word/line).' },
      { q: 'No output found?', a: 'Try different step/offset strategy and separators.' },
    ],
    ru: [
      { q: 'Что такое null/book cipher?', a: 'Сообщение извлекается по правилу позиций (каждый n-й символ/слово/строка).' },
      { q: 'Почему пустой результат?', a: 'Попробуй другой шаг/смещение и разделители.' },
    ],
  },
  steg: {
    en: [
      { q: 'Which filter is best for hidden data?', a: 'Start with LSB and bit-plane filters (0-2).' },
      { q: 'Image gets noisy after filter?', a: 'That is normal for bit-plane visualizations.' },
    ],
    ru: [
      { q: 'С какого фильтра начинать?', a: 'Сначала LSB и bit-plane 0-2.' },
      { q: 'Почему картинка шумная?', a: 'Для битовых плоскостей это нормальное поведение.' },
    ],
  },
  qr: {
    en: [
      { q: 'QR is not detected, what to do?', a: 'Crop tighter around code and improve contrast/clarity.' },
      { q: 'Browser says API unavailable?', a: 'BarcodeDetector is not supported by all browsers.' },
    ],
    ru: [
      { q: 'QR не распознается, что делать?', a: 'Обрежь кадр ближе к коду и повысь контраст/резкость.' },
      { q: 'Почему API недоступно?', a: 'BarcodeDetector поддерживается не во всех браузерах.' },
    ],
  },
  exif: {
    en: [
      { q: 'Why no EXIF data?', a: 'Many services strip metadata on upload/compression.' },
      { q: 'How to inspect suspicious fields?', a: 'Check comments, software tags, GPS and unusual custom keys.' },
    ],
    ru: [
      { q: 'Почему EXIF пустой?', a: 'Многие сервисы удаляют метаданные при загрузке/сжатии.' },
      { q: 'Что смотреть в первую очередь?', a: 'Комментарии, software-теги, GPS и нестандартные поля.' },
    ],
  },
  pngparse: {
    en: [
      { q: 'What chunks are interesting?', a: 'tEXt/iTXt/zTXt/eXIf and unusual ancillary chunks.' },
      { q: 'Not a PNG warning?', a: 'Tool still provides strings and hex dump for generic binaries.' },
    ],
    ru: [
      { q: 'Какие чанки важны?', a: 'tEXt/iTXt/zTXt/eXIf и нестандартные ancillary-чанки.' },
      { q: 'Файл не PNG, что дальше?', a: 'Инструмент все равно покажет strings и hex dump.' },
    ],
  },
  audio: {
    en: [
      { q: 'Why no LSB text from MP3?', a: 'LSB extraction is reliable mostly for PCM WAV data.' },
      { q: 'How to read spectrogram clues?', a: 'Look for horizontal/vertical bright bands and letter-like patterns.' },
    ],
    ru: [
      { q: 'Почему нет LSB в MP3?', a: 'LSB корректно извлекается в основном из PCM WAV.' },
      { q: 'Как читать спектрограмму?', a: 'Ищи яркие полосы и формы, похожие на символы/слова.' },
    ],
  },
  hash: {
    en: [
      { q: 'Hash not recognized?', a: 'Length and alphabet must match known format signatures.' },
      { q: 'Can this crack hashes?', a: 'No, this tool only identifies likely hash types.' },
    ],
    ru: [
      { q: 'Почему хеш не определился?', a: 'Длина и набор символов должны соответствовать сигнатуре формата.' },
      { q: 'Этот инструмент взламывает хеши?', a: 'Нет, он только определяет возможный тип.' },
    ],
  },
  multi: {
    en: [
      { q: 'Why many outputs are garbage?', a: 'Parallel decoding tries multiple methods, only one may be meaningful.' },
      { q: 'Best workflow?', a: 'Pick the most plausible output and continue analysis in a dedicated tool.' },
    ],
    ru: [
      { q: 'Почему много мусорных результатов?', a: 'Параллельный декодер пробует разные методы, осмысленным обычно будет один.' },
      { q: 'Как лучше работать дальше?', a: 'Выбери правдоподобный результат и продолжай в профильном инструменте.' },
    ],
  },
  freq: {
    en: [
      { q: 'How much text is enough?', a: 'Frequency analysis is more reliable on 150+ letters.' },
      { q: 'Which reference to use?', a: 'Use EN for Latin ciphertext, RU for Cyrillic ciphertext.' },
    ],
    ru: [
      { q: 'Какой объем текста нужен?', a: 'Надежнее работает на 150+ буквах.' },
      { q: 'Какой эталон выбрать?', a: 'EN для латиницы, RU для кириллицы.' },
    ],
  },
  primes: {
    en: [
      { q: 'Why are some operations disabled on huge numbers?', a: 'Heavy operations are capped to keep UI responsive in browser.' },
      { q: 'Is primality exact?', a: 'Tool uses fast probabilistic checks with practical deterministic bases.' },
    ],
    ru: [
      { q: 'Почему часть операций отключается на больших числах?', a: 'Тяжелые операции ограничены, чтобы интерфейс не зависал.' },
      { q: 'Проверка простоты точная?', a: 'Используется быстрый Miller-Rabin с практичными детерминированными базами.' },
    ],
  },
  runes: {
    en: [
      { q: 'Can I input mixed runes and Latin?', a: 'Yes, but keep separators clean for stable transliteration.' },
      { q: 'Why gematria sum differs?', a: 'Different rune mappings exist; verify the selected mapping table.' },
    ],
    ru: [
      { q: 'Можно смешивать руны и латиницу?', a: 'Да, но лучше использовать чистые разделители для стабильного результата.' },
      { q: 'Почему сумма гематрии не совпадает?', a: 'Есть разные таблицы соответствий рун, проверь выбранный маппинг.' },
    ],
  },
}

export function getToolFaq(toolId, lang = 'ru') {
  const data = TOOL_FAQ[toolId]
  if (!data) return []
  return lang === 'ru' ? data.ru : data.en
}
