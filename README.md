# UI4AI

В Storybook 46 интерактивных примеров в семи разделах. Панель настроек собрана на компонентах кита. Roboto для Storybook загружается локально из пакета Fontsource.

## Каталог UI4AI

После `npm ci` выполните `npm run catalog` для локальной разработки или `npm run build-catalog` для сборки. Файл `dist/UI4AI.html` можно открыть прямо в браузере. Для статического хостинга используйте содержимое `dist/catalog`.

Каталог использует истории из `src`, панель Settings и компоненты кита. Вкладка «Код» показывает JSX для текущих параметров. Импорты, данные и обработчики передаются из приложения. Примеры их использования есть в соответствующих файлах `*.stories.jsx`. Вариант навигации со шторкой включается при ширине менее 980 px.

## Запуск

Проверено на Node.js 24 и npm 11. В папке проекта выполните `npm ci`, затем `npm run storybook`. Каталог откроется на порту 6006. Команда `npm run build-storybook` создаёт папку `storybook-static` для статического хостинга. Команда `npm run dev` запускает отдельные примеры в Vite, начиная с Button.

Команда `npm run previews` собирает отдельные HTML в `dist/previews`. Для каждой истории нужен один HTML-шаблон. Сборка проверяет пропущенные истории и совпадения имён. Для браузерного теста календарей после сборки выполните `npx playwright install chromium` и `node scripts/check-calendars.mjs`.

## Результаты ревью

Проверены 46 историй. Удалены дублирующий шаблон GroupContainer и три неиспользуемых файла. Входные модули перенесены в HTML, чтобы импорт компонента не запускал его превью. Для GroupContainer оставлен адрес `/group-container.html`.

Внутри одного модуля чипы используют Chip, слайдеры используют Range, а пикеры используют Wheel и PickerFrame. Индикатор статуса один для Avatar и Badge. За фокус и закрытие выпадающих панелей в Select, Calendar, Pagination и Breadcrumbs отвечает usePopup. GroupContainer принимает содержимое через children. В его истории используются Row и TextField.

## Прямые импорты внутри кита

В таблице указаны модули с зависимостями от других JS-модулей кита. Стили, изображения и файлы историй исключены.

| Модуль | Импортирует |
| --- | --- |
| Alert | Button |
| Avatar | StatusDot |
| AvatarGroup | Avatar |
| Badge | StatusDot |
| Breadcrumbs | usePopup, PagePicker |
| Button | Loader |
| Calendar | usePopup, ChevronUpDown, Button, IconButton, ChevronLeft, Pickers |
| ContextMenu | Divider, ChevronRight |
| GroupContainer | Divider |
| IconButton | Button |
| InputBar | TextField, IconButton, SearchIcons, ChevronRight |
| Multiline | FieldContent, Divider |
| NavigationBar | IconButton, ChevronLeft |
| PagePicker | Pickers |
| Pagination | Button, IconButton, ChevronLeft, usePopup, PagePicker |
| Row | SelectionControl, Toggle, Divider, ChevronRight |
| SearchField | TextField, Button, IconButton, SearchIcons |
| Select | usePopup, ChevronUpDown, ContextMenu, Divider, FieldWarning |
| Sheet | NavigationBar |
| Sidebar | NavigationItem, IconButton, ChevronLeft |
| Snackbar | Xmark, Button |
| TabBarWithBlur | NavigationItem |
| TextField | FieldContent, Xmark, Loader, Divider, FieldWarning |
| Toast | Button |
| Toolbar | Divider, IconButton |
| Tooltip | Popover |
| User | Row, Avatar |
| calendarDemo | Calendar, demo |
| chipDemo | Chips, demo, Gear |
| pickerDemo | demo |
| preview | Slider, Chips, TextField |
