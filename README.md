# UI4AI

Набор React-компонентов для мобильных и десктопных интерфейсов. В каталоге 46 интерактивных примеров в семи разделах.

**[Открыть каталог](https://ui4ai-catalog.netlify.app/)**

## Установка в React-проект

Для проекта на Vite с React 19.2.0 и React DOM 19.2.0 выполните команду в папке приложения. Понадобится доступ к приватному репозиторию через Git.

```sh
npm install git+https://github.com/a1iber/ui4ai.git
```

Импортируйте компоненты из `ui4ai/src`. Стили подключаются вместе с компонентом.

```jsx
import { Button } from "ui4ai/src/Button.jsx";

export function SaveButton({ onSave }) {
  return <Button variant="accent" onClick={onSave}>Сохранить</Button>;
}
```

## Как пользоваться каталогом

Выберите компонент и измените его настройки на вкладке **Параметры**. Например, у кнопки можно поменять размер, стиль и состояние. На вкладке **Код** появится JSX для выбранного варианта.

Примеры с импортами и обработчиками лежат в [src](./src) рядом с компонентами. Для кнопки это [Button.stories.jsx](./src/Button.stories.jsx).

## Запуск каталога локально

Чтобы запустить каталог отдельно, скачайте исходники и установите зависимости. Понадобятся Git, Node.js 24 и npm 11.

```sh
git clone https://github.com/a1iber/ui4ai.git
cd ui4ai
npm ci
npm run catalog
```

Откройте адрес, который Vite выведет в терминале.

<details>
<summary>Storybook, сборка и проверка календарей</summary>

| Команда | Результат |
| --- | --- |
| `npm run storybook` | Запускает Storybook на порту 6006 |
| `npm run build-storybook` | Собирает Storybook в `storybook-static/` |
| `npm run build-catalog` | Создаёт автономный файл `dist/UI4AI.html` и сайт в `dist/catalog/` |
| `npm run previews` | Собирает отдельные примеры в `dist/previews/` |

После сборки отдельных примеров можно проверить оба календаря.

```sh
npx playwright install chromium
node scripts/check-calendars.mjs
```

</details>
