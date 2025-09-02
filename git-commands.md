# Команды для git push

## TypeScript Homework:

```bash
cd /d/Нетология/typescript-homework
git init
git add .
git commit -m "Initial commit: TypeScript homework - Movie class and Cart functions"
git remote add origin https://github.com/eugeshha/typescript-homework.git
git push -u origin main
```

## Описание проекта:

- **Класс Movie** - реализует отображение информации о фильмах в формате, соответствующем скриншоту с КиноПоиска
- **Класс Cart** - содержит функции для работы с корзиной:
  - `sum()` - подсчет общей стоимости без скидки
  - `sumWithDiscount(discount)` - подсчет общей стоимости со скидкой
  - `removeItem(id)` - удаление товара по ID
- **100% покрытие тестами** всех функций
- **Строгая типизация** TypeScript с явным указанием типов параметров и возвращаемых значений
