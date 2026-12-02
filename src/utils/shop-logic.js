/**
 * shop-logic.js — «деловые» функции магазина (задание).
 *
 * В каждой функции сознательно видны:
 *   - арифметические операторы:  + - * / %
 *   - операторы сравнения:       > < >= <= === !==
 *   - логические операторы:      && || ! ??
 */

/**
 * Форматирует цену: число → строка «2 000 руб.».
 * @param {number} value — цена в рублях
 * @returns {string}
 */
export function formatPrice(value) {
  // проверка типа (typeof) и защита от NaN
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '';
  }
  return value.toLocaleString('ru-RU') + ' руб.';
}

/**
 * Считает скидку: цена и процент → итоговая цена и экономия.
 * @param {number} price   — цена товара
 * @param {number} percent — размер скидки в процентах (0–100)
 * @returns {{final: number, saved: number}}
 */
export function calculateDiscount(price, percent) {
  // логическое ИЛИ + сравнения: некорректные данные не ломают расчёт
  if (percent <= 0 || percent > 100 || price <= 0) {
    return { final: price, saved: 0 };
  }
  const saved = Math.round((price * percent) / 100); // арифметика: * и /
  return { final: price - saved, saved };            // арифметика: -
}

/**
 * Вычисляет процент скидки по старой и новой цене.
 * @param {number} price    — новая цена
 * @param {number} oldPrice — цена до скидки
 * @returns {number} процент скидки (0, если скидки нет)
 */
export function getDiscountPercent(price, oldPrice) {
  // !, || и >= — старая цена отсутствует или меньше новой → скидки нет
  if (!oldPrice || oldPrice <= price) {
    return 0;
  }
  return Math.round(((oldPrice - price) / oldPrice) * 100); // / и * и -
}

/**
 * Определяет статус товара по остатку на складе.
 * @param {{quantity: number, isAvailable: boolean}} product
 * @returns {{code: string, label: string}} — код для стилей и подпись
 */
export function getProductStatus(product) {
  const quantity = product.quantity;
  const isAvailable = product.isAvailable;

  // логическое ИЛИ: товар скрыт или на складе ноль
  if (!isAvailable || quantity === 0) {
    return { code: 'out', label: 'Нет в наличии' };
  }
  // логическое И + сравнение: остаток маленький
  if (quantity > 0 && quantity <= 5) {
    return { code: 'low', label: 'Осталось мало' };
  }
  return { code: 'ok', label: 'В наличии' };
}

/**
 * Формирует краткое описание: обрезает строку по словам до maxLen символов.
 * @param {string} text   — полное описание
 * @param {number} maxLen — максимальная длина (по умолчанию 90)
 * @returns {string}
 */
export function makeShortDescription(text, maxLen = 90) {
  // ?? — если текст не передан, берём пустую строку
  const safeText = String(text ?? '');
  // строка короткая или длина совпадает — возвращаем как есть
  if (safeText.length <= maxLen) {
    return safeText;
  }
  const cut = safeText.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  const trimmed = lastSpace > 0 ? cut.slice(0, lastSpace) : cut;
  return trimmed.trim() + '…';
}

/**
 * Итоги корзины: позиции, промокод и доставка → все суммы.
 * @param {Array<{price: number, quantity: number}>} items
 * @param {number} promoPercent — скидка промокода в процентах
 * @param {number} deliveryCost — стоимость доставки
 * @returns {{subtotal: number, discount: number, delivery: number, total: number}}
 */
export function calculateCartTotal(items, promoPercent = 0, deliveryCost = 0) {
  // reduce — сумма цен, умноженных на количество
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = Math.round((subtotal * promoPercent) / 100);
  const delivery = subtotal === 0 ? 0 : deliveryCost;
  return {
    subtotal: subtotal,                    // товары без скидки
    discount: discount,                    // скидка промокода
    delivery: delivery,                    // доставка
    total: subtotal - discount + delivery  // итог к оплате
  };
}
