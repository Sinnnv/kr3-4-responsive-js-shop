/**
 * StarRating — звёздный рейтинг товара.
 *
 * Принимает число (например, 4.5) и рисует звёзды: полные ★,
 * полупустая ☆ для дробной части. Текстовая подпись в aria-label
 * нужна скринридерам — символы ★ они читают плохо.
 */

/**
 * @param {{rating: number}} props — оценка от 0 до 5
 */
export default function StarRating({ rating }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0; // логический оператор: есть дробная часть?

  // собираем строку звёзд: полные + половинка + пустые до 5
  let stars = '★'.repeat(fullStars);
  if (hasHalf) {
    stars += '☆';
  }
  stars += '☆'.repeat(5 - fullStars - (hasHalf ? 1 : 0));

  return (
    <span
      className="star-rating"
      role="img"
      aria-label={'Оценка ' + rating + ' из 5'}
    >
      {stars}
    </span>
  );
}
