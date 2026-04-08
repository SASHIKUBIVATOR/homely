# Homely

Homely — это веб-приложение для поиска и публикации жилья с мобильным сценарием, локализацией и входом по SMS-коду. Проект собран на Next.js, использует Prisma и рассчитан на дальнейшую упаковку в PWA.

Макет: https://www.figma.com/design/nOYiKyzqjt2HLdTcY97hKt/Untitled?node-id=0-1&t=kDRuwQz9kfAt2P2z-0

## Что уже есть

- главная страница с поиском
- список объявлений и отдельная карточка объекта
- форма публикации объявления
- избранное и сообщения
- профиль и настройки аккаунта
- переключение языков: `ru`, `en`, `zh`
- авторизация по одноразовому SMS-коду
- seed с тестовыми объектами по Владивостоку

Основные маршруты:

- `/[locale]`
- `/[locale]/sign-in`
- `/[locale]/listings`
- `/[locale]/listings/[id]`
- `/[locale]/offer`
- `/[locale]/favorites`
- `/[locale]/messages`
- `/[locale]/map`
- `/[locale]/account`
- `/[locale]/account/settings`
- `/[locale]/account/profile`

## Стек

- Next.js 14
- React 18
- Prisma
- SQLite
- next-intl
- Tailwind CSS
- next-pwa

## Запуск локально

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

По умолчанию приложение стартует на `http://localhost:3000`.

## Переменные окружения

Нужен файл `.env` с рабочим `DATABASE_URL` и настройками SMS.

Режимы для SMS:

- `SMS_MODE=TEST` — реальные сообщения не отправляются, код фиксированный: `1111`
- `SMS_MODE=PROD` — создаётся OTP-код и отправляется через провайдера

Поддерживаемые провайдеры:

- `TWILIO`
- `SMSAERO`
- `MOCK`

API для авторизации:

- `POST /api/auth/send-otp`
- `POST /api/auth/sign-in`

## База и тестовые данные

Если нужна стартовая база с примерами объявлений, выполните:

```bash
npx prisma generate
npx prisma migrate dev
npx ts-node prisma/seed.ts
```

## PWA

PWA-режим включается в production-сборке. Проверять удобнее через Lighthouse по критериям `Installable` и `Offline`.
