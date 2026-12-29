# UI4AI

Набор React-компонентов для мобильных и десктопных интерфейсов. В каталоге 46 интерактивных примеров в семи разделах.

**[Открыть каталог](https://ui4ai-catalog.netlify.app/)** · [Кнопка](https://ui4ai-catalog.netlify.app/#Button) · [Поле ввода](https://ui4ai-catalog.netlify.app/#TextField) · [Календарь](https://ui4ai-catalog.netlify.app/#Calendar)

Для просмотра нужен доступ к проекту в Netlify. Локально каталог работает без авторизации.

## Как пользоваться каталогом

Выберите компонент и измените его настройки на вкладке **Параметры**. Например, у кнопки можно поменять размер, стиль и состояние. На вкладке **Код** появится JSX для выбранного варианта.

Примеры с импортами и обработчиками лежат в [src](./src) рядом с компонентами. Для кнопки это [Button.stories.jsx](./src/Button.stories.jsx).

## Локальный запуск

В корне проекта выполните команды с Node.js 24 и npm 11.

```sh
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
