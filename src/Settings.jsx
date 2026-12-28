import { Slider } from "./Slider";
import React from "react";
import { FilterChip } from "./Chips";
import { TextField } from "./TextField";

const labels = {
  showScrim: "Затемнение",
  rowLeading: "Слева", rowSelection: "Выбор", rowToggle: "Переключатель", rowDetail: "Детали",
  direction: "Направление", bubblePosition: "Положение в группе", content: "Содержимое", showAuthor: "Автор", chatMessage: "Сообщение",
  device: "Устройство", type: "Тип", showTitle: "Показать заголовок", title: "Заголовок",
  showDescription: "Показать описание", description: "Описание", showSubtitle: "Подзаголовок", subtitle: "Текст подзаголовка",
  buttons: "Кнопки", buttonLayout: "Расположение кнопок",
  showBack: "Кнопка «Назад»", showAction: "Кнопка действия", action: "Текст кнопки", showClose: "Кнопка закрытия",
  children: "Текст", edge: "Указатель", selected: "Выбран", label: "Подсказка", message: "Ошибка",
  pages: "Количество страниц", kind: "Тип", selection: "Выбор", groupType: "Тип", orientation: "Ориентация", count: "Количество элементов", variant: "Стиль", size: "Размер", shape: "Форма", animate: "Анимация", avatarStatus: "Статус", progress: "Прогресс", color: "Цвет", composition: "Состав", button: "Кнопка", buttonLabel: "Текст кнопки", position: "Иконка",
  placement: "Плейсхолдер", state: "Состояние", percentage: "Проценты", group: "Заголовок группы", leading: "Иконка слева", trailing: "Иконка справа", actions: "Действия",
  resizer: "Изменение высоты", divider: "Разделитель", background: "Фон", theme: "Тема", surface: "Поверхность"
};

export function Settings({ meta, args, update, chipSize }) {
  return Object.entries(labels).map(([key, title]) => {
    const condition = meta.argTypes[key]?.if;
    if (condition && args[condition.arg] !== condition.eq) return null;
    if (key === "subtitle" && args.showSubtitle !== "Да") return null;
    if ((key === "selection" && args.kind === "Radio") || !(key in args) || (key === "buttonLabel" && args.button !== "Text")) return null;
    if (key === "progress") return (
      <div className="setting" key={key}>
        <span>{title}</span>
        <Slider label={title} value={args[key]} step={1}
          onChange={value => update(key, value)} />
      </div>
    );
    const options = meta.argTypes[key]?.options;
    return !options ? (
      <div className="setting" key={key} data-surface="light">
        <span>{title}</span>
        <TextField label={title}
          value={args[key]} onValueChange={value => update(key, value)} />
      </div>
    ) : (
      <fieldset key={key}>
        <legend>{title}</legend>
        <div className="options">
          {options.map(value => (
            <FilterChip size={chipSize} showCheck={false} key={value} selected={args[key] === value}
              onClick={() => update(key, value)}>
              {value[0].toUpperCase() + value.slice(1).replace("-", " ")}
            </FilterChip>
          ))}
        </div>
      </fieldset>
    );
  });
}
