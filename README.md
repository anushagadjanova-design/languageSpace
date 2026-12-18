# Language Space — compact GitHub + Render edition

Language Space is a responsive Chinese and English learning website. The project currently uses only **GitHub + Render** for source control and hosting. It does not require Supabase, PostgreSQL, Netlify, or a separate API server.

## Files to upload

```text
index.html
package.json
server.js
README.md
```

Upload the four files directly to the root of the GitHub repository. Keep `package.json` at the root.

## Render settings

Create a **Web Service** connected to the GitHub repository:

- Runtime: Node
- Build Command: `npm install`
- Start Command: `npm start`
- Instance: Free is acceptable for an initial test

Render provides `PORT` automatically. Do not set a hard-coded port.

## Vocabulary loaded on demand

The large dictionaries are fetched from public raw JSON files hosted on GitHub when a learner opens the relevant dictionary. They are not bundled into the small HTML file, so initial page load stays light. The browser cache can reuse downloaded files.

### Chinese — HSK 3.0 (2025 syllabus)

Four level files are loaded:

- HSK 1: 300 new entries
- HSK 2: 200 new entries (500 cumulative)
- HSK 3: 500 new entries (1,000 cumulative)
- HSK 4: 1,000 new entries (2,000 cumulative)

The online HSK list supplies simplified/traditional forms, pinyin, tone patterns, source parts of speech, and example sentences. Russian meanings are matched by simplified/traditional Chinese characters from the HSK Chinese–Uzbek–Russian dataset by Zitou (CC BY 4.0). If a word is absent from that Russian dataset, the interface marks the translation as missing instead of showing an English definition as Russian. The page also includes a small offline starter set of HSK words (HSK 1–4) with Russian meanings.

Source: **Yujay, hsk3-vocabulary**, data version 2026.11.7, derived from the 2025 HSK examination syllabus. Data licence: **CC BY 4.0**. Attribution: “HSK 3.0 word data: hsk3-vocabulary by Yujay (hanzidrill.com/open-data), CC BY 4.0.” Russian meanings: **Zitou, HSK Chinese–Uzbek–Russian Vocabulary**, CC BY 4.0; attribution: “Russian meanings from Zitou (zitou.app), CC BY 4.0.” Both datasets are unofficial and not affiliated with CLEC/CTI.

### English — CEFR A1–B2

The current English collection contains 3,679 level-tagged records (3,677 distinct headwords across the source records):

- A1: 898 records
- A2: 793 records
- B1: 691 records
- B2: 1,297 records

Each entry supplies a CEFR label, part of speech, and IPA transcription. The dataset is unofficial and community-made; it may include incorrect level labels, missing definitions, or other errors. Its repository states that it is free for personal and educational projects. Review its terms before using this data in a commercial product.

Source: **Talha Kasikci, cefr-vocabulary-dataset**. The Russian translation lookup is supplemented from **shamilfrontend/english-russian-dictionary**; its README attributes text to Wiktionary under CC BY-SA 3.0 and notes that some translations/transcriptions can be incomplete or need editorial review. About 3,225 distinct English headwords in the CEFR set match an entry in that translation list. Words without a matched Russian translation show an available English definition, or a note that a translation is missing.

The English list is a broad A1–B2 learning corpus, not a claim to contain every word in the English language.

## Parts of speech and sentence roles

Dictionary filters classify words by part of speech: nouns, verbs, adjectives, adverbs, pronouns, prepositions, conjunctions, determiners/articles, numerals, particles, interjections, measure words, and phrases where supplied by the source.

The grammar page separately explains sentence functions: subject (подлежащее), predicate (сказуемое), object (дополнение), complement, modifier/attribute (определение), and adverbial (обстоятельство). These are sentence roles, not parts of speech.

## Pronunciation / audio

The site uses the browser's built-in Web Speech API (`SpeechSynthesis`) for on-demand word and example playback:

- Chinese uses the `zh-CN` voice where installed.
- English uses `en-GB`, falling back to an available English voice.

This is generated speech from the learner's device, not pre-recorded studio audio. Available voice, accent, and quality depend on the browser and installed operating-system language packs. HSK dataset audio fields in the current release are empty; separately licensed audio assets are not redistributed.

## Chinese practice and tone training

The Chinese practice area includes two interactive tracks: a 10-item tone-identification drill (four lexical tones plus neutral-tone examples) and a 12-item HSK vocabulary/grammar quiz. Each answer gives Russian-language feedback and an explanation. The tone guide explains pitch movement, the practical low realization of the third tone, and common tone changes for 你好, 不, and 一. Listening examples include tone contrasts and common tone-change phrases. Browser speech synthesis is used for playback; it is a listening aid, not an automatic pronunciation assessment.

## Other functionality

- Separate Chinese and English learning areas; switching language resets search and filters.
- HSK 1–4 level pages and level-specific dictionary filters.
- Search across word, pronunciation, meaning and traditional form.
- Part-of-speech and level filters.
- Word and example pronunciation buttons.
- Browser-local favourites, learned words, chosen language, and guest profile.
- Teacher cards: Anush (Chinese) and Sarvinoz (English).
- Chinese grammar page includes Russian explanations of the four lexical tones, the neutral tone, tone changes in connected speech, and playable examples using the device's Chinese speech voice.
- Russian meanings and Russian example translations are used for the embedded HSK starter words; when an online HSK entry has no Russian counterpart, the source's English meaning is shown with a clear note.

## Important limitations

- No user accounts or cloud synchronisation yet. Progress is stored only in the current browser using localStorage.
- The upstream HSK dataset provides English definitions and example translations. The embedded starter vocabulary has Russian meanings and example translations; other online words may still show English until Russian translations are added.
- English CEFR definitions and level tags are not guaranteed error-free; the source dataset explicitly warns about gaps.
- TTS availability and voice quality vary by device.
- The site loads the large dictionaries from GitHub Raw; learners need an internet connection when first loading the dictionaries. If GitHub raw access fails, the page shows an error and a retry option.

## Local run

```bash
npm install
npm start
```

Open `http://localhost:10000`.


## HSK offline starter vocabulary

The Chinese dictionary includes an embedded starter list for offline preview and learning. When the learner opens the HSK dictionary with internet access, the site loads the full level datasets from the public GitHub Raw files listed above. The embedded list is a fallback, not a replacement for the complete 2,000-word HSK 1–4 dataset.


## Игровое прохождение HSK

В китайском разделе добавлена игровая карта: HSK 1–4, по 50 последовательных уровней в каждом (всего 200). Каждый уровень содержит 5 заданий; для прохождения нужно ответить правильно минимум на 4. За результат начисляется от 1 до 3 звёзд, прогресс и разблокированные уровни сохраняются в localStorage этого браузера. Следующий уровень открывается после предыдущего, а следующий HSK — после прохождения всех 50 уровней предыдущего.

Сложность растёт по мере продвижения: уровни 1–10 — узнавание значений, 11–20 — пиньинь, 21–30 — аудирование с озвучиванием браузером, 31–40 — перевод фраз, 41–50 — работа со словами в контексте предложений. Словарные вопросы используют доступные записи выбранного HSK; объём слов зависит от загруженного словаря и офлайн-набора.


## Игровая система HSK

Игровой маршрут полностью подписан на русском языке. В каждом HSK — 50 последовательных уровней. Первый уровень начинается с простого выбора перевода знакомых слов; затем набор слов и варианты ответов постепенно расширяются. Уровни 11–20 проверяют чтение и пиньинь, 21–30 — распознавание на слух, 31–40 — перевод предложений, 41–50 — понимание слов в контексте. На каждом уровне 5 заданий; для прохождения нужно не менее 4 правильных ответов. За результат начисляются звёзды, прогресс хранится в браузере.


## Русский перевод и части речи

Для китайского словаря подключён отдельный HSK-словарь с русскими значениями (Zitou, CC BY 4.0). Сопоставление выполняется по упрощённому и традиционному написанию. Части речи берутся из исходной разметки HSK и нормализуются в русские категории: существительные, глаголы, прилагательные, наречия, местоимения, числительные, счётные слова, предлоги, союзы, частицы и междометия. Несколько категорий показываются вместе, если слово действительно используется в разных ролях. Члены предложения не смешиваются с частями речи.


## Китайское произношение и грамматика

Раздел «Произношение» отделён от «Грамматики» и включает четыре самостоятельных модуля: инициали (声母), финали (韵母), четыре лексических тона и нейтральный тон, а также основные случаи изменения тонов в потоке речи (变调). В грамматике оставлены грамматические конструкции и члены предложения.

Классификация китайской лексики использует категории китайской грамматики: существительные, глаголы, прилагательные, числительные, счётные слова, местоимения, наречия, предлоги, союзы, частицы, междометия и звукоподражания. Для частотных учебных слов добавлены проверенные словарные переопределения; неоднозначные слова могут менять функцию в зависимости от контекста. Например, 多少 (duōshao) в вопросах классифицируется как вопросительное местоимение, а не глагол. Члены предложения (подлежащее, сказуемое, дополнение и др.) не смешиваются с частями речи.

## Исправление запуска и раздел произношения

Исправлена критическая ошибка JavaScript: объект маршрутизации страниц ссылался на `pronunciationPage`, но функция отсутствовала. Из-за этого выполнение скрипта останавливалось до первоначального рендеринга интерфейса, и сайт показывал только фон. Функция страницы произношения добавлена; включены таблицы инициалей и финалей, четыре тона и нейтральный тон, а также основные правила изменения тонов. Проверены синтаксис JavaScript и рендер главной страницы и страницы произношения в тестовом окружении.
