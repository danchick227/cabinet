# Структура приложения

- `pages/` — страницы обзора заявок и отдельной заявки.
- `components/dashboard/` — компоненты страницы обзора и списка заявок.
- `components/order/` — компоненты страницы заявки и её позиций.
- `components/invoice/` — шаблон формируемого PDF-счёта.
- `components/shared/` — общие элементы интерфейса.
- `components/layout/` — элементы общей компоновки страниц.
- `data/database/tables/` — CSV-таблицы; их схема описана в `data/database/SCHEMA.md`.
- `data/database/index.ts` — чтение CSV, `data/orders.ts` — подготовка данных для страниц.
- `data/demoDate.ts` — старые демонстрационные данные, к страницам не подключены.
- `types/` — типы данных интерфейса; `assets/fonts/` — шрифты для PDF.
- `App.tsx` — маршруты, `main.tsx` — точка входа, `index.css` — общие стили.
