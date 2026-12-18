# Language Space

Премиальная адаптивная платформа для изучения китайского и английского языков.

**Стек:** React · TypeScript · Vite · Supabase · Render Static Site

## Что уже подготовлено

- Первый экран с выбором китайского или английского языка.
- Запоминание выбранного языка в браузере.
- Адаптивная тёмная дизайн-система Dark Premium.
- Основная навигация и мобильное меню.
- Обзорный кабинет в гостевом режиме.
- Раздельные страницы словаря и грамматики для выбранного языка.
- Поиск и фильтры словаря на демонстрационных записях.
- Локальное добавление демонстрационных слов в избранное.
- Демонстрационные карточки слов с переворотом и озвучиванием.
- Аудиопримеры через встроенный Speech Synthesis браузера (если подходящий голос доступен на устройстве).
- Карточки преподавателей: Ануш (китайский) и Сарвиноз (английский).
- Страницы прогресса и профиля.
- Форма регистрации/входа, готовая к подключению Supabase Auth.
- SQL-миграция с базовыми таблицами, индексами, триггером профиля и RLS-политиками.
- Render Blueprint для публикации статического Vite-приложения.

**Важно:** словарь в текущем проекте содержит только несколько демонстрационных записей для проверки интерфейса. Это не полный HSK 3.0 и не полный словарь CEFR. Полные проверенные наборы данных нужно импортировать отдельным этапом. Статистика кабинета пока показывает нулевые значения, а не выдуманный прогресс.

## Локальный запуск

Требуется Node.js 22.12 или новее.

```bash
npm install
npm run dev
```

Открой адрес, который покажет Vite (обычно `http://localhost:5173`).

Проверка production-сборки:

```bash
npm run build
npm run preview
```

## GitHub

1. Создай пустой репозиторий `language-space` на GitHub.
2. Распакуй проект в отдельную папку.
3. В этой папке выполни:

```bash
git init
git add .
git commit -m "Initial Language Space foundation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/language-space.git
git push -u origin main
```

Замени `YOUR_USERNAME` на свой GitHub username.

## Render deployment

Проект предназначен для **Render Static Site**, а не Render Web Service: Vite собирает статические HTML/CSS/JS-файлы в `dist`.

1. Открой Render Dashboard → **New** → **Static Site**.
2. Подключи GitHub и выбери репозиторий `language-space`.
3. Укажи:
   - Name: `language-space`
   - Branch: `main`
   - Root Directory: оставить пустым, если `package.json` лежит в корне репозитория
   - Build Command: `npm install --include=dev && npm run build`
   - Publish Directory: `dist`
4. Нажми **Create Static Site**.

В корне проекта есть `render.yaml`, который описывает Static Site, build command, публикацию из `dist` и rewrite всех маршрутов на `/index.html` для React Router. При создании через Blueprint Render может прочитать этот файл автоматически.

## Supabase setup

1. Создай проект в Supabase.
2. Открой SQL Editor.
3. Выполни содержимое `supabase/migrations/0001_initial_schema.sql`.
4. В Supabase Project Settings → API найди Project URL и publishable/anon key.
5. В Render → Static Site → Environment добавь:
   - `VITE_SUPABASE_URL` = Project URL
   - `VITE_SUPABASE_ANON_KEY` = publishable/anon key (или legacy anon key)
6. После добавления переменных запусти новый deploy.

Не добавляй `service_role` / secret key в переменные `VITE_*` и никогда не помещай его во frontend. Vite встраивает переменные `VITE_*` в браузерный bundle; для клиентского приложения используй только публичный publishable/anon key и правильно настроенные RLS policies.

В Supabase Auth проверь Site URL и Redirect URLs. Добавь production URL сайта Render, например `https://language-space.onrender.com/**`.

## Импорт учебных слов

В проект добавлен скрипт `scripts/import-vocabulary.mjs` и пример структуры `data/import/vocabulary.example.json`. Скрипт проверяет обязательные поля, язык, произношение и дубликаты, затем загружает записи в таблицу `vocabulary` пакетами.

Когда подготовишь настоящий проверенный датасет:

1. Скопируй `data/import/vocabulary.example.json` в `data/import/vocabulary.json` и замени пример реальными данными.
2. Скопируй `.env.import.example` в `.env.import`.
3. Заполни локальные `SUPABASE_URL` и приватный `SUPABASE_SERVICE_ROLE_KEY`.
4. Запусти `npm run import:vocabulary`.

Файл `.env.import` исключён из Git. Никогда не загружай service-role/secret key в браузер, Render frontend environment или GitHub. Импортёр выполняется только локально. Чтобы слова стали видны пользователям, в проверенных записях должны быть `verified: true`, `source_name` и `source_version`.

## Переменные окружения

`.env.example` содержит только названия клиентских переменных. Для локальной разработки создай `.env.local` на основе примера и заполни собственными данными Supabase. Файл `.env.local` не коммитится.

## Папки проекта

```text
src/
  components/     переиспользуемые компоненты интерфейса
  context/        состояние приложения и авторизации
  data/           демонстрационные данные и шаблоны импорта
  lib/             Supabase client и вспомогательные функции
  pages/           страницы приложения, включая профили преподавателей
  types/           общие TypeScript-типы
  App.tsx          маршруты
  main.tsx         точка входа
  index.css        дизайн-система и адаптивные стили
supabase/
  migrations/      SQL-схема базы данных и RLS
public/            статические ресурсы
render.yaml        конфигурация Render Static Site
```

## Что ещё предстоит реализовать

1. Импортировать официальный набор HSK 3.0 с проверкой версии стандарта, уникальности слов и накопительных объёмов.
2. Подготовить проверенный английский словарь A1–B2 с источниками и лицензией на использование.
3. Добавить полноценные уроки китайской и английской грамматики.
4. Реализовать настоящие упражнения, оценивание ответов, историю сессий и интервальное повторение с сохранением в Supabase.
5. Добавить аудиоматериалы/голоса и отдельную проверку произношения, если подключается соответствующий сервис.
6. Реализовать редактируемые профили преподавателей и административный интерфейс для наполнения материалов.

## Лицензирование учебных данных

Перед импортом внешних словарей и аудио проверь условия лицензии и разрешение на распространение. Не копируй закрытые списки/аудио в публичный проект без разрешения.
