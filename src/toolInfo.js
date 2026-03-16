/**
 * Ariadne — tool descriptions and workflow hints.
 * Two layers: TOOL_INFO (what/how) + TOOL_EXTRA (workflow/example/limits)
 */

export const TOOL_INFO = {
  base64: {
    ru: {
      tool: 'Мгновенно кодирует и декодирует Base64. Вставь строку — получи результат без лишних кликов.',
      method: 'Base64 — это не шифрование, а способ «упаковать» бинарные данные в безопасные ASCII-символы. Обратимо на 100%.',
    },
    en: {
      tool: 'Instantly encodes and decodes Base64 strings. Paste text, get the result without extra clicks.',
      method: 'Base64 is not encryption — it\'s a way to represent binary data as safe ASCII text. Fully reversible.',
    },
  },
  hex: {
    ru: {
      tool: 'Конвертирует текст в шестнадцатеричный вид и обратно. Удобно для работы с бинарными данными.',
      method: 'Каждый байт записывается двумя символами 0–9/A–F. Пробелы между байтами — опционально.',
    },
    en: {
      tool: 'Converts text to hex and back. Handy for inspecting binary data byte by byte.',
      method: 'Each byte becomes two hex symbols from 0–9/A–F. Spaces between bytes are optional.',
    },
  },
  morse: {
    ru: {
      tool: 'Кодирует и декодирует азбуку Морзе. Поддерживает точки, тире и пробелы как разделители.',
      method: 'Каждая буква и цифра заменяется уникальной комбинацией коротких (·) и длинных (—) сигналов.',
    },
    en: {
      tool: 'Encodes and decodes Morse code. Supports dots, dashes, and spaces as separators.',
      method: 'Every letter and digit maps to a unique sequence of short (·) and long (—) signals.',
    },
  },
  binary: {
    ru: {
      tool: 'Переводит текст в двоичный код и обратно. Каждый символ — 8 бит.',
      method: 'Текст хранится в виде 8-битных групп. Пробелы между ними — это разделители символов, не часть кода.',
    },
    en: {
      tool: 'Translates text to binary and back. Every character becomes 8 bits.',
      method: 'Text is stored as 8-bit groups. Spaces between them are separators, not part of the encoding.',
    },
  },
  layout: {
    ru: {
      tool: 'Исправляет текст, набранный не в той раскладке. Спасает от "ghbdtn" и возвращает "привет".',
      method: 'Не перевод и не транслитерация — только замена символов по физическим позициям клавиш EN/RU.',
    },
    en: {
      tool: 'Fixes text typed in the wrong keyboard layout. Turns "ghbdtn" back into "привет".',
      method: 'Not translation or transliteration — just remapping key positions between EN and RU layouts.',
    },
  },
  rot: {
    ru: {
      tool: 'Шифр сдвига ROT-N для латиницы и кириллицы. Сдвигай от 1 до 100.',
      method: 'Каждая буква сдвигается по своему алфавиту на N позиций. ROT13 — самый популярный вариант.',
    },
    en: {
      tool: 'ROT-N shift cipher for both Latin and Cyrillic alphabets. Shift from 1 to 100.',
      method: 'Each letter shifts N positions within its alphabet. ROT13 is the most common variant.',
    },
  },
  atbash: {
    ru: {
      tool: 'Зеркальный шифр Атбаш: A↔Z, B↔Y и так далее. Работает для латиницы и кириллицы.',
      method: 'Атбаш симметричен — один и тот же алгоритм и шифрует, и расшифровывает.',
    },
    en: {
      tool: 'Mirror substitution cipher: A↔Z, B↔Y, and so on. Works for Latin and Cyrillic.',
      method: 'Atbash is symmetric — the same operation both encrypts and decrypts.',
    },
  },
  brute: {
    ru: {
      tool: 'Пробует все 26 (или 33) сдвига Цезаря сразу и выводит список кандидатов.',
      method: 'Пространство ключей мало — перебрать все варианты быстро. Ищи тот, что читается осмысленно.',
    },
    en: {
      tool: 'Tries all 26 (or 33) Caesar shifts at once and lists every candidate.',
      method: 'The key space is tiny — brute-forcing is instant. Look for the output that reads like real text.',
    },
  },
  vigenere: {
    ru: {
      tool: 'Полиалфавитный шифр Виженера с ключевым словом. Поддерживает шифрование и расшифровку.',
      method: 'Каждая буква сдвигается на значение соответствующей буквы ключа. Сильнее простого Цезаря.',
    },
    en: {
      tool: 'Polyalphabetic Vigenère cipher with a keyword. Supports both encryption and decryption.',
      method: 'Each letter shifts by the value of the corresponding key letter. Much stronger than simple Caesar.',
    },
  },
  playfair: {
    ru: {
      tool: 'Шифр Плейфера: шифрует пары букв через таблицу 5×5.',
      method: 'Пары букв обрабатываются по правилам строк и столбцов 5×5-матрицы, построенной из ключа.',
    },
    en: {
      tool: 'Playfair cipher: encrypts letter pairs through a 5×5 grid.',
      method: 'Letter pairs are processed by row/column rules of a 5×5 matrix built from the key.',
    },
  },
  bacon: {
    ru: {
      tool: 'Работает с кодом Бэкона — паттернами A/B или 0/1 по пять символов на букву.',
      method: 'Бэкон — ранняя форма бинарного кодирования. Каждая буква представлена 5-битной группой.',
    },
    en: {
      tool: 'Handles Bacon cipher — A/B or 0/1 patterns, five symbols per letter.',
      method: 'Bacon is an early form of binary encoding. Each letter is a 5-bit group.',
    },
  },
  xor: {
    ru: {
      tool: 'XOR-анализатор: текст или hex, фиксированный ключ или брутфорс однобайтового ключа.',
      method: 'XOR накладывает ключ на данные побитово. Используется в потоковых шифрах и стеганографии.',
    },
    en: {
      tool: 'XOR analyzer: text or hex input, fixed key or single-byte bruteforce mode.',
      method: 'XOR applies a key bitwise to data. Common in stream ciphers and basic obfuscation.',
    },
  },
  railfence: {
    ru: {
      tool: 'Шифр «изгородь»: текст пишется зигзагом, затем считывается строками.',
      method: 'Транспозиционный шифр без замены букв — только перестановка их порядка.',
    },
    en: {
      tool: 'Rail fence cipher: text is written in a zigzag, then read row by row.',
      method: 'A transposition cipher — it reorders characters without substituting them.',
    },
  },
  transposition: {
    ru: {
      tool: 'Столбчатая транспозиция с ключом: переставляет столбцы по алфавитному порядку ключа.',
      method: 'Символы шифротекста те же самые — изменён только порядок их следования.',
    },
    en: {
      tool: 'Columnar transposition with a keyword: reorders columns by alphabetical key order.',
      method: 'The ciphertext has the same characters — only their positions are scrambled.',
    },
  },
  nullcipher: {
    ru: {
      tool: 'Помогает извлечь скрытое сообщение из «нулевого» шифра: каждый N-й символ, буква слова и т.д.',
      method: 'Послание прячется в открытом тексте — нужно лишь знать правило извлечения позиций.',
    },
    en: {
      tool: 'Extracts hidden messages from null ciphers: every Nth char, word-index letters, and more.',
      method: 'The secret hides inside plaintext — you just need to know the extraction rule.',
    },
  },
  steg: {
    ru: {
      tool: 'Анализирует изображения: 37 фильтров каналов и битовых плоскостей, плюс извлечение LSB-текста.',
      method: 'Стеганография прячет данные в младших битах пикселей. Часто невидимо глазу, но читается инструментом.',
    },
    en: {
      tool: 'Analyzes images with 37 channel and bit-plane filters, plus LSB text extraction.',
      method: 'Steganography hides data in the least significant pixel bits — invisible to the eye, readable by tools.',
    },
  },
  qr: {
    ru: {
      tool: 'Декодирует QR-код из загруженного изображения прямо в браузере.',
      method: 'Использует API браузера для распознавания. Лучше работает с контрастными, обрезанными изображениями.',
    },
    en: {
      tool: 'Decodes a QR code from an uploaded image, entirely in the browser.',
      method: 'Uses browser detection API. Works best with high-contrast, tightly cropped images.',
    },
  },
  exif: {
    ru: {
      tool: 'Читает EXIF-метаданные из фотографий: GPS, камера, дата, ПО и скрытые теги.',
      method: 'EXIF хранится внутри JPEG/PNG/TIFF. Многие платформы его удаляют — но не всегда.',
    },
    en: {
      tool: 'Reads EXIF metadata from photos: GPS, camera model, date, software, and hidden tags.',
      method: 'EXIF lives inside JPEG/PNG/TIFF files. Many platforms strip it on upload — but not all.',
    },
  },
  pngparse: {
    ru: {
      tool: 'Разбирает PNG-чанки и извлекает строки из любого бинарного файла. Есть hex-дамп.',
      method: 'PNG — чанковый формат. Метаданные и скрытые подсказки часто прячутся в tEXt, iTXt, zTXt.',
    },
    en: {
      tool: 'Parses PNG chunks and extracts strings from any binary file. Includes a hex dump view.',
      method: 'PNG is a chunked format. Metadata and hidden clues often hide in tEXt, iTXt, zTXt chunks.',
    },
  },
  audio: {
    ru: {
      tool: 'Показывает осциллограмму и спектрограмму аудиофайла. Умеет извлекать LSB из WAV.',
      method: 'Данные в звуке часто видны как горизонтальные полосы или аномалии на спектрограмме.',
    },
    en: {
      tool: 'Shows waveform and spectrogram for audio files. Can extract LSB data from WAV.',
      method: 'Hidden data in audio often appears as horizontal bands or anomalies in the spectrogram.',
    },
  },
  hash: {
    ru: {
      tool: 'Определяет тип хеша по длине и формату: MD5, SHA-1, SHA-256, bcrypt, JWT, NTLM и другие.',
      method: 'Разные алгоритмы дают хеши разной длины и структуры. Инструмент сравнивает по паттернам.',
    },
    en: {
      tool: 'Identifies hash types by length and format: MD5, SHA-1, SHA-256, bcrypt, JWT, NTLM, and more.',
      method: 'Different algorithms produce hashes of specific lengths and structures. Matched by patterns.',
    },
  },
  multi: {
    ru: {
      tool: 'Прогоняет ввод через 8+ декодеров параллельно: Base64, Hex, Binary, ROT13, Morse и другие.',
      method: 'Полезно как разведка — когда не знаешь формат. Выбери осмысленный результат и иди дальше.',
    },
    en: {
      tool: 'Runs input through 8+ decoders in parallel: Base64, Hex, Binary, ROT13, Morse, and more.',
      method: 'Great for reconnaissance when the format is unknown. Pick the meaningful result and continue.',
    },
  },
  freq: {
    ru: {
      tool: 'Строит частотный профиль букв шифротекста с наложением эталонов английского и русского.',
      method: 'Простые подстановочные шифры сохраняют частоту букв — это делает их взламываемыми статистически.',
    },
    en: {
      tool: 'Builds a letter frequency profile with English and Russian reference overlays.',
      method: 'Simple substitution ciphers preserve letter frequency — that makes them statistically breakable.',
    },
  },
  primes: {
    ru: {
      tool: 'Проверяет простоту числа, разбивает на множители и генерирует простые в диапазоне.',
      method: '3301 — простое число и важный маркер в пазлах Cicada. Эта страница отдаёт ему должное.',
    },
    en: {
      tool: 'Checks primality, factorizes numbers, and generates primes within a range.',
      method: '3301 is prime and a key marker in Cicada puzzles. This page pays it proper respect.',
    },
  },
  runes: {
    ru: {
      tool: 'Транслитерирует текст в руны Старшего Футарка и считает гематрию по таблицам Cicada 3301.',
      method: 'В Cicada руны несут числовые значения. Одно слово в разных таблицах даёт разную сумму.',
    },
    en: {
      tool: 'Transliterates text to Elder Futhark runes and computes gematria for Cicada 3301 puzzles.',
      method: 'In Cicada, runes carry numerical values. The same word gives different sums in different tables.',
    },
  },
}

export const TOOL_EXTRA = {
  base64: {
    ru: {
      workflow: 'Вставь строку и сразу увидишь результат. Переключатель encode/decode — рядом.',
      example: 'SGVsbG8sIHdvcmxkIQ== → Hello, world!',
      limits: 'Не все Base64-строки — валидный текст после декода. Бинарные данные будут выглядеть как мусор.',
    },
    en: {
      workflow: 'Paste a string and see the result instantly. Encode/decode toggle is right there.',
      example: 'SGVsbG8sIHdvcmxkIQ== → Hello, world!',
      limits: 'Not all Base64 decodes to readable text. Binary data will look like garbage.',
    },
  },
  hex: {
    ru: {
      workflow: 'Вставь hex-дамп или текст. Пробелы между байтами не обязательны, но удобны.',
      example: '48 65 6c 6c 6f → Hello',
      limits: 'Длина hex-строки должна быть чётной. Нечётная — значит, данные обрезаны.',
    },
    en: {
      workflow: 'Paste a hex dump or plain text. Spaces between bytes are optional but helpful.',
      example: '48 65 6c 6c 6f → Hello',
      limits: 'Hex string length must be even. Odd length means truncated data.',
    },
  },
  morse: {
    ru: {
      workflow: 'Буквы разделяй пробелом, слова — косой чертой /. Для декода — вставь готовый Морзе.',
      example: '.... . .-.. .-.. --- → HELLO',
      limits: 'Кириллица не поддерживается в стандартном Морзе — только латиница и цифры.',
    },
    en: {
      workflow: 'Separate letters with spaces, words with /. For decode, paste existing Morse code.',
      example: '.... . .-.. .-.. --- → HELLO',
      limits: 'Standard Morse only covers Latin letters and digits — no Cyrillic.',
    },
  },
  binary: {
    ru: {
      workflow: 'Подавай 8-битные группы, разделённые пробелами. Смешанный ввод — очисти его сначала.',
      example: '01001000 01101001 → Hi',
      limits: 'Группы не кратные 8 битам — ошибка парсинга.',
    },
    en: {
      workflow: 'Feed 8-bit groups separated by spaces. Mixed input — clean it first.',
      example: '01001000 01101001 → Hi',
      limits: 'Groups not divisible by 8 bits will cause a parse error.',
    },
  },
  layout: {
    ru: {
      workflow: 'Вставь «неправильный» текст и нажми конвертацию. Направление EN→RU или RU→EN — переключи при необходимости.',
      example: 'ghbdtn → привет',
      limits: 'Работает только для стандартной QWERTY и стандартной ЙЦУКЕН-раскладки.',
    },
    en: {
      workflow: 'Paste the "wrong" text and convert. Switch EN→RU or RU→EN direction as needed.',
      example: 'ghbdtn → привет',
      limits: 'Works only for standard QWERTY and standard ЙЦУКЕН layouts.',
    },
  },
  rot: {
    ru: {
      workflow: 'Выбери алфавит (Latin/Russian), выставь сдвиг ползунком. Decrypt = encode с обратным сдвигом.',
      example: 'ROT13: Hello → Uryyb',
      limits: 'Символы не из выбранного алфавита (цифры, знаки) не меняются.',
    },
    en: {
      workflow: 'Pick alphabet (Latin/Russian), set shift with the slider. Decrypt = encode with opposite shift.',
      example: 'ROT13: Hello → Uryyb',
      limits: 'Characters outside the chosen alphabet (digits, symbols) are passed through unchanged.',
    },
  },
  atbash: {
    ru: {
      workflow: 'Просто вставь текст. Атбаш не требует ключа — он симметричен.',
      example: 'HELLO → SVOOL',
      limits: 'Работает отдельно для латиницы и для кириллицы.',
    },
    en: {
      workflow: 'Just paste text. Atbash needs no key — it is symmetric by design.',
      example: 'HELLO → SVOOL',
      limits: 'Latin and Cyrillic are treated as separate alphabets.',
    },
  },
  brute: {
    ru: {
      workflow: 'Вставь зашифрованный текст, выбери язык. Просмотри 26 строк — найди осмысленный вариант.',
      example: 'Sello World → сдвиг -1 → Hello World',
      limits: 'ROT работает только с буквами. Кириллица и спецсимволы не затрагиваются.',
    },
    en: {
      workflow: 'Paste ciphertext, pick language, scan the 26 candidates for readable output.',
      example: 'Sello World → shift -1 → Hello World',
      limits: 'ROT only affects letters. Cyrillic and special characters are untouched.',
    },
  },
  vigenere: {
    ru: {
      workflow: 'Введи ключевое слово и текст. Кнопка encrypt/decrypt переключает режим.',
      example: 'Ключ KEY: HELLO → RIJVS',
      limits: 'Ключ должен содержать только буквы. Числа и символы — ошибка.',
    },
    en: {
      workflow: 'Enter a keyword and the text. Toggle encrypt/decrypt mode with the button.',
      example: 'Key KEY: HELLO → RIJVS',
      limits: 'Key must contain only letters. Numbers and symbols will cause an error.',
    },
  },
  playfair: {
    ru: {
      workflow: 'Укажи ключ — таблица строится автоматически. Шифруй/дешифруй пары (I/J совмещаются).',
      example: 'Ключ MONARCHY: HELLO → CFASW',
      limits: 'Только латиница. J заменяется на I по классике Плейфера.',
    },
    en: {
      workflow: 'Enter a key — the table builds automatically. Encrypt/decrypt digraph pairs (I/J merged).',
      example: 'Key MONARCHY: HELLO → CFASW',
      limits: 'Latin only. J is merged with I as per classic Playfair rules.',
    },
  },
  bacon: {
    ru: {
      workflow: 'Вставь A/B-строку или бинарный паттерн группами по 5. Инструмент декодирует каждую группу в букву.',
      example: 'AABBA AABBB → HI',
      limits: 'Пробел после каждой 5-символьной группы — обязателен для правильного декода.',
    },
    en: {
      workflow: 'Paste an A/B string or binary pattern in groups of 5. Each group decodes to a letter.',
      example: 'AABBA AABBB → HI',
      limits: 'Spaces after each 5-char group are required for correct parsing.',
    },
  },
  xor: {
    ru: {
      workflow: 'Начни с однобайтового брутфорса — он быстро показывает кандидатов. Затем переходи к ключу в text/hex.',
      example: '1f 0a 1f XOR 2a → байтовый результат для дальнейшего анализа',
      limits: 'Длинные случайные данные могут выглядеть «читаемо» при неверном ключе.',
    },
    en: {
      workflow: 'Start with single-byte bruteforce — it quickly surfaces candidates. Then switch to text/hex key.',
      example: '1f 0a 1f XOR 2a → byte output for next-stage analysis',
      limits: 'Random data can look semi-readable even with the wrong key.',
    },
  },
  railfence: {
    ru: {
      workflow: 'Проверяй несколько значений rails, ориентируясь на наиболее читаемый текст.',
      example: 'WEAREDISCOVEREDRUNATONCE → классика Rail Fence',
      limits: 'Короткие строки дают много похожих кандидатов — нужен контекст.',
    },
    en: {
      workflow: 'Test multiple rail counts and keep the most coherent candidate.',
      example: 'WEAREDISCOVEREDRUNATONCE is a classic Rail Fence demo.',
      limits: 'Short strings yield many similarly noisy candidates — context helps.',
    },
  },
  transposition: {
    ru: {
      workflow: 'Подбирай ключ и смотри, как восстанавливается порядок столбцов.',
      example: 'Столбчатый шифр сохраняет статистику букв, но меняет их порядок.',
      limits: 'Без длины/структуры ключа пространство перебора растёт быстро.',
    },
    en: {
      workflow: 'Tune the key and validate reconstructed column order by language clues.',
      example: 'Columnar ciphers preserve symbol stats but scramble positions.',
      limits: 'Without key-length hints, the search space grows quickly.',
    },
  },
  nullcipher: {
    ru: {
      workflow: 'Ищи правило: каждый N-й символ, позиция в слове, индекс строки — попробуй все.',
      example: 'Первые буквы каждого слова складываются в скрытое послание.',
      limits: 'Без подсказки о схеме вариантов слишком много.',
    },
    en: {
      workflow: 'Search for the rule: every Nth char, word position, line index — try them all.',
      example: 'First letters of each word spell out the hidden message.',
      limits: 'Without a hint about the extraction rule, the search space is large.',
    },
  },
  steg: {
    ru: {
      workflow: 'Начни с LSB/bit-plane 0–2, затем проверь каналы RGB и комбинированные фильтры.',
      example: 'Скрытый текст часто проявляется в LSB одного из каналов.',
      limits: 'JPEG-компрессия обычно уничтожает LSB-данные. Используй PNG-оригинал.',
    },
    en: {
      workflow: 'Start with LSB/bit-plane 0–2, then inspect RGB channels and combined filters.',
      example: 'Hidden text often appears in the LSB of a single channel.',
      limits: 'JPEG compression usually destroys LSB payloads. Use the original PNG.',
    },
  },
  qr: {
    ru: {
      workflow: 'Загрузи изображение, при нужде повысь контраст и обрежь QR плотнее.',
      example: 'QR может содержать URL, ключ, токен или фрагмент ARG-пазла.',
      limits: 'Распознавание зависит от качества изображения и API браузера.',
    },
    en: {
      workflow: 'Upload the image; boost contrast and crop tighter around the QR if needed.',
      example: 'QR may contain a URL, token, key, or puzzle clue.',
      limits: 'Detection depends on image quality and browser API support.',
    },
  },
  exif: {
    ru: {
      workflow: 'Смотри GPS, software, comment и нестандартные теги в первую очередь.',
      example: 'GPS-координаты в EXIF сразу дают место съёмки.',
      limits: 'Многие платформы удаляют метаданные при пересохранении — не всегда.',
    },
    en: {
      workflow: 'Check GPS, software, comments, and unusual custom tags first.',
      example: 'EXIF coordinates can reveal the capture location instantly.',
      limits: 'Many platforms strip metadata on re-upload — but not all.',
    },
  },
  pngparse: {
    ru: {
      workflow: 'Проверь tEXt/iTXt/zTXt/eXIf, затем используй strings и hex dump для нетипичных маркеров.',
      example: 'Подсказка может лежать в ancillary-чанке с текстом.',
      limits: 'Данные в чанках не всегда читаемы как UTF-8.',
    },
    en: {
      workflow: 'Check tEXt/iTXt/zTXt/eXIf first, then use strings and hex dump for unusual markers.',
      example: 'A clue may be hiding in an ancillary text chunk.',
      limits: 'Chunk payload is not always valid UTF-8 text.',
    },
  },
  audio: {
    ru: {
      workflow: 'Сравни осциллограмму и спектр, затем проверь LSB для WAV.',
      example: 'Текст или изображения в аудио видны на спектрограмме как полосы.',
      limits: 'MP3/OGG с потерями плохо подходят для LSB-извлечения.',
    },
    en: {
      workflow: 'Compare waveform and spectrogram, then test WAV LSB extraction.',
      example: 'Hidden content often appears as spectral bands in the spectrogram.',
      limits: 'Lossy formats like MP3/OGG are unreliable for LSB extraction.',
    },
  },
  hash: {
    ru: {
      workflow: 'Определи формат, затем используй внешние инструменты crack/lookup при необходимости.',
      example: '32 hex-символа → скорее всего MD5 или NTLM',
      limits: 'Одинаковая длина может соответствовать нескольким алгоритмам.',
    },
    en: {
      workflow: 'Identify the format first, then use dedicated cracking/lookup tools if needed.',
      example: '32 hex chars → likely MD5 or NTLM',
      limits: 'The same length can match multiple hash families.',
    },
  },
  multi: {
    ru: {
      workflow: 'Используй как разведку — выбери осмысленный результат и продолжай в нужном инструменте.',
      example: 'Из 8 декодеров читаемым может оказаться только URL decode.',
      limits: 'Много шумных результатов — это норма. Нужен контекст задачи.',
    },
    en: {
      workflow: 'Use as reconnaissance — pick the best-looking output, continue in a dedicated tool.',
      example: 'Among many decoders, only URL decode may produce readable text.',
      limits: 'Many noisy outputs are expected without task context.',
    },
  },
  freq: {
    ru: {
      workflow: 'Собери достаточно длинный шифротекст, выбери эталон языка и сравни частотные пики.',
      example: 'Пики E/T/A в английском часто указывают на подстановочный шифр.',
      limits: 'Короткие тексты (< 50 символов) дают статистически нестабильные выводы.',
    },
    en: {
      workflow: 'Gather enough ciphertext, pick a language reference, compare frequency peaks.',
      example: 'E/T/A peaks often indicate a substitution-like structure in English.',
      limits: 'Short texts (< 50 chars) give statistically unreliable results.',
    },
  },
  primes: {
    ru: {
      workflow: 'Проверяй простоту и диапазоны быстро. Тяжёлые операции запускай на разумных размерах.',
      example: '3301 — простое число, ключевой маркер Cicada 3301.',
      limits: 'Браузерные лимиты защищают от зависаний на очень больших числах.',
    },
    en: {
      workflow: 'Use primality and range checks first. Run heavy operations only on practical sizes.',
      example: '3301 is prime and a frequently used puzzle marker.',
      limits: 'Browser guardrails intentionally cap huge-number operations.',
    },
  },
  runes: {
    ru: {
      workflow: 'Сначала выбери таблицу рун, потом транслитерируй и считай гематрию.',
      example: 'Одно слово в разных транслитерациях может давать разные суммы.',
      limits: 'Существует несколько несовместимых таблиц соответствий рун.',
    },
    en: {
      workflow: 'Choose a rune table first, then transliterate and compute gematria.',
      example: 'Different transliterations of the same word can produce different sums.',
      limits: 'Multiple incompatible rune mapping tables exist.',
    },
  },
}

export function getToolInfo(toolId, lang = 'ru') {
  const item  = TOOL_INFO[toolId]
  const extra = TOOL_EXTRA[toolId]

  const fallback = lang === 'ru'
    ? {
        tool:     'Описание для этого инструмента пока не добавлено.',
        method:   'Обычно такие инструменты применяют для декодирования, шифрования или форензики.',
        workflow: 'Попробуй вставить данные, получить результат и проверить его в соседних инструментах.',
        example:  'Пример зависит от конкретной задачи и формата входа.',
        limits:   'Ограничения зависят от объёма данных, формата и особенностей браузера.',
      }
    : {
        tool:     'Description for this tool has not been added yet.',
        method:   'These utilities are typically used for decoding, cipher analysis, or forensics.',
        workflow: 'Try an input → output → validate chain across adjacent tools.',
        example:  'Example depends on task context and input format.',
        limits:   'Limits depend on data size, format, and browser capabilities.',
      }

  if (!item) return fallback

  const base = lang === 'ru' ? item.ru : item.en
  const ext  = extra ? (lang === 'ru' ? extra.ru : extra.en) : {}
  return { ...fallback, ...base, ...ext }
}
