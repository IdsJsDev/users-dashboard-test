# Users Dashboard

Тестовое задание: небольшой дашборд пользователей на Next.js.

![Users Dashboard screenshot](docs/screenshots/dashboard.png)

## Что есть

- таблица пользователей из DummyJSON
- пагинация через `limit` и `skip`
- поиск по пользователям
- сортировка по имени, фамилии, возрасту и роли
- состояние фильтров и пагинации хранится в URL
- loading, empty и error states
- адаптивная верстка

## Стек

- Next.js App Router
- React
- TypeScript
- TanStack Query
- CSS Modules

## Решения

Для загрузки данных использую TanStack Query, чтобы не писать вручную кэширование, retry, loading и error states.

Глобальный state manager не добавлял, потому что состояние здесь небольшое. Поиск, сортировка и пагинация синхронизируются с query params, поэтому страницу можно открыть по ссылке с тем же состоянием.

Стили написаны на CSS Modules без UI-библиотеки, чтобы было видно саму верстку и структуру компонентов.

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Скрипты

```bash
npm run dev
npm run lint
npm run build
npm start
```

## Структура

```txt
src/
  app/
  components/
    app-layout/      # общий layout
    ui/              # простые UI-компоненты
  features/
    users-dashboard/
      api/           # запросы и query keys
      directory/     # таблица, toolbar, пагинация
      model/         # типы данных
      utils/
  hooks/             # общие hooks
  query/
    query-provider.tsx
```

## API

Используется DummyJSON:

- `https://dummyjson.com/users`
- `https://dummyjson.com/users/search`
