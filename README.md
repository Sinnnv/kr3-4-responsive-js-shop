# ShopProject — учебный интернет-магазин на React

Проект переписан с чистого HTML/CSS ([kr1-html-css-shop](https://github.com/Sinnnv/kr1-html-css-shop-))
на **React 18 + Vite** и оформлен в стиле сайта MLPath: тёмно-синяя тема,
розовый акцент, терминальные подписи, шрифты Manrope и JetBrains Mono.

![Каталог на десктопе](docs/screenshots/desktop-catalog.png)

## Запуск

```bash
npm install      # один раз — установить зависимости
npm run dev      # запуск для разработки: http://localhost:5173
npm run build    # production-сборка в папку dist
npm run preview  # локальный просмотр сборки: http://localhost:4173
```

## Стек и структура

React 18, Vite 5, react-router-dom 6 (HashRouter — работает на GitHub Pages
без настроек сервера), чистый CSS без фреймворков.

```
kr1-react-shop/
├── index.html                    # точка входа HTML: тема до загрузки CSS, шрифты
├── package.json
├── vite.config.js                # base: './' — сборка работает в под-папке
├── .github/workflows/deploy.yml  # автопубликация на GitHub Pages
├── docs/
│   ├── lighthouse-report.html    # сохранённый Lighthouse-отчёт
│   ├── lighthouse-report.json
│   └── screenshots/              # скриншоты адаптива и тем
├── public/
│   ├── favicon.svg
│   ├── fonts/                    # Manrope и JetBrains Mono (woff2)
│   └── images/                   # фото товаров: .jpg (400w) + .jpg-large (800w)
└── src/
    ├── main.jsx                  # вход React: роутер, корзина, консоль-демо
    ├── App.jsx                   # каркас: шапка, маршруты, тема, «наверх»
    ├── data/
    │   ├── products.js           # товары: строки, числа, булевы, объекты
    │   ├── reviews.js            # отзывы
    │   └── faq.js                # вопросы и ответы
    ├── utils/
    │   ├── shop-logic.js         # функции: цена, скидка, статус, описание
    │   └── console-demo.js       # вывод результатов функций в консоль
    ├── hooks/useLocalStorage.js  # хук: состояние + сохранение в localStorage
    ├── context/CartContext.jsx   # корзина всего приложения
    ├── components/               # Header, Footer, ProductCard, ProductModal,
    │                             # StarRating, BackToTop, ScrollToTop
    ├── pages/                    # Главная, Каталог, Товар, Корзина, Контакты, FAQ
    └── styles/global.css         # стили: нумерованные секции, темы, адаптив
```

Страницы повторяют структуру исходного сайта: `Главная`, `Каталог`,
`Товар/:id` (аналог `product.html?id=N`), `Корзина` (вместо `order.html`),
`Контакты`, `FAQ`.

## Фичи на React (12)

| № | Фича | Где смотреть | Механика |
|---|------|--------------|----------|
| 1 | Фильтр по категориям | Каталог, слева | `useState` (массив выбранных) + `useMemo` |
| 2 | Фильтр по диапазону цены | Каталог, поля «от/до» | сравнения `>=` `<=` в фильтре |
| 3 | Живой поиск по названию | Каталог, сверху | controlled input, `toLowerCase().includes()` |
| 4 | Сортировка (цена ↑↓, рейтинг) | Каталог, селект | `.sort()` по числовым ключам |
| 5 | Корзина с сохранением | «Корзина» | `CartContext` + хук `useLocalStorage` |
| 6 | Промокод SHOP10 −10% | Корзина, справа | сравнение строк `===`, `calculateCartTotal` |
| 7 | Смена тёмной/светлой темы | Кнопка ☾ в шапке | `data-theme` на `<html>` + CSS-переменные |
| 8 | Модальное окно «Заказ в 1 клик» | Страница товара | `role="dialog"`, закрытие по Esc и клику мимо |
| 9 | Мобильное бургер-меню | Шапка, до 700px | `useState` + `aria-expanded` |
| 10 | Валидация форм | Корзина, Контакты, модалка | ошибки по полям, `role="alert"` |
| 11 | Кнопка «наверх» | Правый нижний угол | слушатель `scroll`, порог 400px |
| 12 | FAQ-аккордеон | Страница FAQ | один открытый вопрос, `aria-expanded` |

Дополнительно: способ доставки самовывоз/курьер пересчитывает итог,
количество товаров меняется кнопками −/+ , «похожие товары» на странице
товара фильтруются по категории.

## Функции из задания — `src/utils/shop-logic.js`

| Функция | Что делает | Операторы |
|---------|-----------|-----------|
| `formatPrice(value)` | число → строка «2 000 руб.» | `typeof`, `\|\|` |
| `calculateDiscount(price, percent)` | итоговая цена и экономия | `*`, `/`, `-`, `\|\|`, `<=`, `>` |
| `getDiscountPercent(price, oldPrice)` | процент скидки по двум ценам | `!`, `\|\|`, `>=`, `/`, `*` |
| `getProductStatus(product)` | статус: «В наличии», «Осталось мало», «Нет в наличии» | `!`, `\|\|`, `&&`, `===`, `<=`, `>` |
| `makeShortDescription(text, maxLen)` | обрезка описания по словам | `??`, `<=`, `>`, `slice` |
| `calculateCartTotal(items, promo, delivery)` | суммы корзины | `+`, `*`, `-`, `/`, `===` |

Результат работы функций выводится в консоль при загрузке страницы
(`src/utils/console-demo.js`, вызывается в `main.jsx`). Проверка:
открыть сайт → F12 → вкладка Console. В консоли 10 групп: типы данных,
каждая функция по отдельности, арифметика, сравнения, логические операторы
и сводная таблица товаров через `console.table`.

## Доступность

- Семантическая разметка: `header`, `nav`, `main`, `footer`, `table`,
  `fieldset`/`legend`, `label` у каждого поля — большинство интерфейсов
  работает без ARIA вообще.
- ARIA только там, где без него не обойтись:
  - `aria-expanded` + `aria-controls` — бургер и FAQ-аккордеон
    (кнопка сообщает, раскрыта ли панель);
  - `role="dialog"` + `aria-modal` + `aria-labelledby` — модальное окно;
  - `role="alert"` — тексты ошибок форм (скринридер прочтёт сразу);
  - `aria-label` — иконочные кнопки без текста (тема, удалить, −/+);
  - `aria-label` у рейтинга — символы ★☆ скринридеры читают плохо;
  - `aria-hidden="true"` — декоративный терминал и иконки.
- Все изображения имеют осмысленные `alt` (название товара + тип картинки);
  у аватарок alt с именем автора, декоративные элементы спрятаны.
- Контраст текста в обеих темах проходит порог AA (аудит Lighthouse: 100).

## Lighthouse-аудит

Проводился на production-сборке (`npm run build` + `npm run preview`),
эмуляция телефона, Lighthouse 11:

| Категория | Балл |
|-----------|------|
| Performance | 91 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Отчёт сохранён: `docs/lighthouse-report.html` (открыть в браузере),
скриншот: `docs/screenshots/lighthouse-report.png`.
Перепроверить самому: DevTools → Lighthouse → «Accessibility» → Analyze.

## Адаптивная вёрстка

- Три брейкпоинта: 1100px (планшет: 2 колонки сеток, один столбец героя)
  и 700px (телефон: бургер, всё в одну колонку).
- **Адаптивные таблицы**: таблица корзины на телефоне превращается в карточки
  (`td::before` берёт подпись из `data-label`), таблица характеристик — в блоки;
  `.table-wrap` даёт горизонтальную прокрутку на средних экранах.
- **Адаптивные формы**: сетка полей 2 колонки → 1 колонка; поля и кнопки
  тянутся на всю ширину; у телефона `inputMode="tel"` и автозаполнение.
- **Responsive images**: у карточек и страницы товара `srcset` из двух файлов
  (400w и 800w для ретины) + `sizes`; у всех `img` заданы `width`/`height`
  (нет прыжков layout — CLS 0.001) и `loading="lazy"`.
- Скриншоты проверки: `docs/screenshots/` — desktop (1280px) и mobile (390px)
  для всех страниц.

## Публикация на GitHub Pages

1. Создать репозиторий и запушить проект (см. команды ниже).
2. В настройках репозитория: **Settings → Pages → Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` сам соберёт и опубликует сайт
   при каждом пуше в `main`.

Git-команды для загрузки:

```bash
git init
git add .
git commit -m "React-версия магазина: каталог, корзина, промокод, темы"
git branch -M main
git remote add origin https://github.com/Sinnnv/ИМЯ_РЕПОЗИТОРИЯ.git
git push -u origin main
```

Проверено локально: `npm run dev`, `npm run build`, `npm run preview`,
просмотр сборки в Chrome на 1280px и 390px, корзина сохраняется после
перезагрузки страницы (localStorage), функции пишут в консоль.
