# ⊗ Ariadne — набор инструментов для ARG/CTF

`Ariadne` — браузерный toolkit для разбора шифров, анализа файлов, стеганографии и вспомогательной криптоаналитики.

Все вычисления выполняются локально в браузере.

## Что внутри

- Кодирование: `Base64`, `Hex`, `Morse`, `Binary`, `Смена раскладки`
- Классические шифры: `ROT-N`, `Atbash`, `Caesar Brute`, `Vigenere`, `Playfair`, `Bacon`, `XOR`, `Rail Fence`, `Columnar`, `Null/Book`
- Изображения: `Image Analyser`, `QR Decoder`, `EXIF Viewer`, `File Parser`
- Аудио: `Audio Analyser`
- Аналитика: `Hash ID`, `Multi-decode`, `Freq. Analysis`, `Prime Tools`, `Runes/Gematria`

## Быстрый старт (локально)

```bash
git clone https://github.com/eldar12391/Ariadne.git
cd ariadne
npm install
npm run dev
```

Открыть: `http://localhost:5173`

### Проверка качества и сборки

```bash
npm run lint
npm run build
```

## Запуск через Docker

### Вариант 1: docker compose

```bash
docker compose up -d --build
```

Открыть: `http://localhost:8080`

Остановить:

```bash
docker compose down
```

### Вариант 2: вручную

```bash
docker build -t ariadne:local .
docker run --rm -p 8080:80 ariadne:local
```

Открыть: `http://localhost:8080`

## Обновление проекта на GitHub

```bash
git add .
git commit -m "Описание изменений"
git push
```

## Публикация Docker-образа (GHCR)

После авторизации в GHCR:

```bash
docker build -t ghcr.io/eldar12391/ariadne:latest .
docker push ghcr.io/eldar12391/ariadne:latest
```

Запуск опубликованного образа:

```bash
docker run --rm -p 8080:80 ghcr.io/eldar12391/ariadne:latest
```

## Структура проекта

```text
ariadne/
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── modules.js
    ├── i18n.js
    ├── toolInfo.js
    ├── tokens.js
    ├── components/
    ├── tools/
    └── lib/
```

## Как добавить новый инструмент

1. Добавить метаданные в `src/modules.js`.
2. Добавить локализацию названия в `src/i18n.js`.
3. Создать компонент в `src/tools/NewTool.jsx`.
4. Подключить инструмент в `TOOL_MAP` внутри `src/App.jsx`.

## Лицензия

MIT
