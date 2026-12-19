# Hobbyo

Приложение на React, TypeScript, Vite и Tailwind CSS.

## Запуск в Windows PowerShell

Из папки `app` выполните `npm.cmd ci`, затем `npm.cmd run dev`.
Откройте адрес из строки Local.

Для проверки сборки выполните `npm.cmd run build`, для проверки кода — `npm.cmd run lint`.

## Структура

Правила организации файлов и компонентов описаны в [AGENTS.md](../AGENTS.md).

```text
src/
  app/
    App/
      index.tsx
      style.css
  assets/
    styles/
      global.css
  pages/
    HomePage/
      index.tsx
      style.css
      components/
        CounterButton/
          index.tsx
          style.css
  main.tsx
```

Статические файлы с прямым URL размещайте в `public/`.
