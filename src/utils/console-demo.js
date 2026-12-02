/**
 * console-demo.js — вывод результатов функций в консоль (задание).
 *
 * Вызывается один раз при старте приложения (см. src/main.jsx).
 * Откройте DevTools (F12) → вкладка Console, чтобы увидеть результат.
 */

import products from '../data/products.js';
import {
  formatPrice,
  calculateDiscount,
  getDiscountPercent,
  getProductStatus,
  makeShortDescription,
  calculateCartTotal
} from './shop-logic.js';

export function runShopLogicDemo() {
  /* --- 1. Типы данных: строка, число, логическое значение, объект --- */
  console.group('1. Типы данных: строки, числа, булевы значения, объект');

  const sampleName = 'Беспроводные наушники SoundWave'; // string
  const samplePrice = 1000;                             // number
  const sampleAvailable = true;                         // boolean
  const sampleProduct = {                               // object
    id: 1,
    name: sampleName,
    price: samplePrice,
    isAvailable: sampleAvailable
  };

  console.log('Строка (string):', sampleName, '— typeof:', typeof sampleName);
  console.log('Число (number):', samplePrice, '— typeof:', typeof samplePrice);
  console.log('Логическое (boolean):', sampleAvailable, '— typeof:', typeof sampleAvailable);
  console.log('Объект (object):', sampleProduct, '— typeof:', typeof sampleProduct);
  console.groupEnd();

  /* --- 2. Форматирование цены --- */
  console.group('2. formatPrice — форматирование цены');

  console.log('formatPrice(1000)  →', formatPrice(1000));
  console.log('formatPrice(3000)  →', formatPrice(3000));
  console.log('formatPrice("abc") →', JSON.stringify(formatPrice('abc')), '(не число — пустая строка)');
  console.groupEnd();

  /* --- 3. Расчёт скидки --- */
  console.group('3. calculateDiscount и getDiscountPercent — расчёт скидки');

  console.log('calculateDiscount(2000, 20) →', calculateDiscount(2000, 20), '(итог и экономия)');
  console.log('calculateDiscount(1500, 0)  →', calculateDiscount(1500, 0), '(скидки нет)');
  console.log('getDiscountPercent(2000, 2500) →', getDiscountPercent(2000, 2500), '%');
  console.log('getDiscountPercent(1500, 0)    →', getDiscountPercent(1500, 0), '%');
  console.groupEnd();

  /* --- 4. Статусы товаров --- */
  console.group('4. getProductStatus — статус каждого товара');

  products.forEach((product) => {
    const status = getProductStatus(product);
    console.log(product.name, '→', status.label, '(остаток: ' + product.quantity + ' шт.)');
  });
  console.groupEnd();

  /* --- 5. Краткие описания --- */
  console.group('5. makeShortDescription — краткое описание');

  console.log('Полное описание (длина ' + products[0].description.length + ' симв.):');
  console.log(' ', products[0].description);
  console.log('makeShortDescription(описание, 60) →');
  console.log(' ', makeShortDescription(products[0].description, 60));
  console.groupEnd();

  /* --- 6. Итоги корзины --- */
  console.group('6. calculateCartTotal — итоги корзины');

  const cartDemo = [
    { id: 1, price: 1000, quantity: 2 },
    { id: 3, price: 2000, quantity: 1 }
  ];
  console.log('Позиции корзины:', cartDemo);
  console.log('Итоги (промокод 10%, доставка 300 руб.):', calculateCartTotal(cartDemo, 10, 300));
  console.groupEnd();

  /* --- 7. Арифметические операторы --- */
  console.group('7. Арифметические операторы (+ - * / %)');

  const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
  console.log('Сумма всех товаров: 1000 + 1500 + … =', totalPrice);
  console.log('Средняя цена (totalPrice / products.length) =', Math.round(totalPrice / products.length));
  console.log('Остаток деления 1000 % 300 =', 1000 % 300, '(старший разряд цены)');
  console.groupEnd();

  /* --- 8. Операторы сравнения --- */
  console.group('8. Операторы сравнения (> < >= <= === !==)');

  const headphones = products[0]; // наушники, 1000 руб.
  const vrGlasses = products[5];  // VR-очки, 3000 руб.
  console.log('Наушники дешевле VR-очков: 1000 < 3000 →', headphones.price < vrGlasses.price);
  console.log('VR-очки дороже 2500 руб.: 3000 >= 2500 →', vrGlasses.price >= 2500);
  console.log('Цена наушников === 1000 →', headphones.price === 1000);
  console.log('Категория часов !== "Электроника" →', products[1].category !== 'Электроника');
  console.groupEnd();

  /* --- 9. Логические операторы --- */
  console.group('9. Логические операторы (&& || !)');

  const hasDiscount = getDiscountPercent(headphones.price, headphones.oldPrice) > 0;
  const hasStock = getProductStatus(headphones).code !== 'out';
  console.log('Наушники: есть скидка И есть на складе (&&) →', hasDiscount && hasStock);
  console.log('Наушники: скидка ИЛИ новинка (||) →', hasDiscount || headphones.isNew);
  console.log('VR-очки НЕ в наличии (!) →', !vrGlasses.isAvailable);
  console.groupEnd();

  /* --- 10. Сводная таблица по всем товарам --- */
  console.log('Сводная таблица товаров (console.table):');
  console.table(
    products.map((product) => ({
      id: product.id,
      товар: product.name,
      категория: product.category,
      цена: formatPrice(product.price),
      скидка: getDiscountPercent(product.price, product.oldPrice) + '%',
      статус: getProductStatus(product).label
    }))
  );
}
