import { Link } from 'react-router-dom';
import { formatPrice, getDiscountPercent, getProductStatus } from '../utils/shop-logic.js';
import StarRating from './StarRating.jsx';

/**
 * ProductCard — карточка товара в каталоге и на главной.
 *
 * Задания, которые здесь выполнены:
 *   - изображение с srcset/sizes и корректным alt (адаптивные картинки);
 *   - статус товара и бейджи считаются функциями из shop-logic.js;
 *   - кнопка заказа неактивна, если товара нет на складе.
 *
 * @param {{
 *   product: object,
 *   onAddToCart: Function,
 *   isAdded: boolean
 * }} props
 */
export default function ProductCard({ product, onAddToCart, isAdded }) {
  const status = getProductStatus(product);
  const discountPercent = getDiscountPercent(product.price, product.oldPrice);

  // бейджи собираются из булевых полей товара
  const badges = [];
  if (product.isFeatured) badges.push({ text: 'Хит', mod: 'badge--hit' });
  if (product.isNew) badges.push({ text: 'Новинка', mod: 'badge--new' });
  if (product.isBestseller) badges.push({ text: 'Выбор покупателей', mod: 'badge--hit' });
  if (discountPercent > 0) badges.push({ text: '-' + discountPercent + '%', mod: 'badge--sale' });
  if (!product.isAvailable) badges.push({ text: 'Нет в наличии', mod: 'badge--muted' });

  return (
    <article className={'product-card' + (status.code === 'out' ? ' product-card--out' : '')}>
      <div className="product-card__media">
        {/* srcset подбирает файл под плотность экрана: 400w или 800w */}
        <img
          className="product-card__img"
          src={product.image}
          srcSet={product.image + ' 400w, ' + product.imageLarge + ' 800w'}
          sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 360px"
          alt={product.name + ' — фото товара'}
          width="400"
          height="240"
          loading="lazy"
        />
        <ul className="product-card__badges" aria-label="Метки товара">
          {badges.map((badge) => (
            <li key={badge.text} className={'badge ' + badge.mod}>{badge.text}</li>
          ))}
        </ul>
      </div>

      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__title">
          <Link to={'/product/' + product.id}>{product.name}</Link>
        </h3>

        <div className="product-card__meta">
          <StarRating rating={product.rating} />
          <span className={'stock-status stock-status--' + status.code}>{status.label}</span>
        </div>

        <p className="product-card__price">
          {formatPrice(product.price)}
          {product.oldPrice > 0 && (
            <span className="product-card__old-price">{formatPrice(product.oldPrice)}</span>
          )}
        </p>

        <div className="product-card__actions">
          <button
            className="button button--primary"
            type="button"
            onClick={() => onAddToCart(product)}
            disabled={!product.isAvailable}
          >
            {!product.isAvailable ? 'Нет в наличии' : isAdded ? 'В корзине ✓' : 'В корзину'}
          </button>
          <Link className="button button--ghost" to={'/product/' + product.id}>
            Подробнее
          </Link>
        </div>
      </div>
    </article>
  );
}
