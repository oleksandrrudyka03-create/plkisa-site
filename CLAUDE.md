# Лендинг PLkisaBot

Одностраничный сайт бесплатного Telegram-бота @czarnakisabot (польский для русскоязычных, 70 уроков A1–C1). Общие правила — в `D:\Projects\CLAUDE.md`, код бота — `D:\Projects\bots\plkisa`.

- Адрес: ещё не опубликован.
- Сделан скиллами `landing-kit`, Taste Skill (`design-taste-frontend`) и `frontend-design` 17.10.2026, до 18.10 лежал в `D:\Projects\promo\landing`.

## Файлы
- `index.html`, `styles.css`, `script.js` — сайт без сборки, правится прямо в файлах.
- `og.png` (1200×630) — превью ссылки в мессенджерах и соцсетях.
- `assets/` — листы уроков и карточки заданий (рисует модуль бота), фото и видео трамвая с Wikimedia Commons; лицензии — в `assets/credits.json` и в подвале страницы.
- `make_bot_images.py` — перерисовать листы уроков и задания функциями `lesson_sheet` и `task_card` из `bots\plkisa\plkisa_images.py`: `python make_bot_images.py`. Слова листов сверены с темами уроков в `plkisa_program.json`: как в боте, 6 слов по теме, 1–2 глагола; в уроке грамматики 3 задания. Если меняешь размер листа, поправь `width`/`height` у картинки в `index.html`.
- `screens/`, `.taste-skill/` — скриншоты и отчёты проверок, в git не идут.

## Проверка
- Инспектор Taste Skill: `node C:\Users\oleks\.claude\skills\taste-skill\scripts\inspect.mjs index.html` (снимки 1440, 768 и 390 — в `.taste-skill\inspect`). Его FAIL про эмодзи — осознанное исключение: это настоящие сообщения бота в макете Telegram.
- Обычный `chrome --headless --window-size=390,...` телефон не покажет: окно уже ~500px он не делает, страница обрезается. Для 390 нужен инспектор или эмуляция через DevTools.
