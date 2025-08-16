# Telegram Membership Bot — Subscription-gated Content (TypeScript + grammY)

Бот, который **проверяет подписку** на канал и открывает доступ к разделам с карточками пожеланий.
Стек: **Node.js 20 + TypeScript + grammY**, опционально **Redis** для кэша подписки/рейтлимита.

## Возможности
- Проверка подписки на канал (`getChatMember`), канал задаётся через `.env` (`CHANNEL_USERNAME` и/или `CHANNEL_ID`).
- Главное меню с категориями → подкатегории → карточки (пожелания/советы).
- Случайные карточки по категории или вообще по всем.
- Rate-limit на нажатия (по умолчанию 2 секунды).
- Кэш результата проверки подписки на 5 минут (в Redis, при отсутствии Redis — в памяти).
- Dockerfile + docker-compose (с Redis).

## Быстрый старт (локально)
```bash
# 1) Зависимости
npm i

# 2) Настройки
cp .env.example .env
# Отредактируй .env: BOT_TOKEN, CHANNEL_USERNAME=@catr_tinder (или CHANNEL_ID)

# 3) Запуск в dev
npm run dev

# 4) (опционально) Запуск через Docker
docker compose up --build
```

> **Важно:** бот должен быть **администратором** канала, чтобы `getChatMember` работал стабильно.

## Скрипты
- `npm run dev` — tsx watch (long polling)
- `npm run build` — компиляция в `dist/`
- `npm start` — запуск из `dist/`

## Переменные окружения
- `BOT_TOKEN` — токен бота (обязательно)
- `CHANNEL_USERNAME` — ник канала с `@` (например, `@catr_tinder`) **или**
- `CHANNEL_ID` — числовой ID канала (например, `-1001234567890`)
- `REDIS_URL` — например, `redis://localhost:6379` (опционально)
- `SUB_CACHE_TTL` — TTL кэша подписки в секундах (по умолчанию 300)
- `RL_INTERVAL_MS` — интервал рейтлимита в миллисекундах (по умолчанию 2000)

## Лицензия
MIT @Nauvvi1
