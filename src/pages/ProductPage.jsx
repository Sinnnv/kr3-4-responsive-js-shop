import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import products from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import ProductModal from '../components/ProductModal.jsx';
import StarRating from '../components/StarRating.jsx';
import { useCart } from '../context/CartContext.jsx';
import {
  formatPrice,
  getDiscountPercent,
  getProductStatus,
  calculateDiscount
} from '../utils/shop-logic.js';

/**
 * ProductPage — страница товара (аналог product.html?id=N исходного сайта).
 *
 * Здесь работают:
 *   - таблица характеристик (адаптивная);
 *   - кнопки «В корзину» и «Заказать в 1 клик» (модальное окно, фича 8);
 *   - расчёт скидки и статуса из shop-logic.js.
 */
export default function ProductPage() {
  const { id } = useParams();
  const { addItem, isInCart } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // находим товар по id из адресной строки
  const product = products.find((item) => item.id === Number(id));

  // товара с таким id нет — показываем сообщение (не падаем)
  if (!product) {
    document.title = 'Товар не найден — ShopProject';
    return (
      <main className="section">
        <div className="container not-found">
          <h1 className="section-title">$ product not found</h1>
          <p className="section-text">Такого товара нет в каталоге — возможно, ссылка устарела.</p>
          <Link className="btn btn--primary" to="/catalog">Вернуться в каталог</Link>
        </div>
      </main>
    );
  }

  document.title = product.name + ' — ShopProject';

  const status = getProductStatus(product);
  const discountPercent = getDiscountPercent(product.price, product.oldPrice);
  // расчёт скидки: сколько сэкономите от старой цены
  const discountInfo = product.oldPrice > 0
    ? calculateDiscount(product.oldPrice, discountPercent)
    : null;

  // похожие товары — та же категория, исключая текущий
  const related = products.filter(
    (item) => item.category === product.category && item.id !== product.id
  );

  return (
    <main>
      <section className="section">
        <div className="container">

          {/* Хлебные крошки */}
          <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <Link to="/">Главная</Link>
            <span aria-hidden="true">/</span>
            <Link to="/catalog">Каталог</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>

          <div className="product-detail">
            {/* Фото товара: srcset 400w + 800w для ретины */}
            <div className="product-detail__media">
              <img
                className="product-detail__image"
                src={product.image}
                srcSet={product.image + ' 400w, ' + product.imageLarge + ' 800w'}
                sizes="(max-width: 900px) 92vw, 520px"
                alt={product.name + ' — фотография товара крупным планом'}
                width="400"
                height="240"
              />
            </div>

            <div className="product-detail__info">
              <p className="product-card__category">{product.category}</p>
              <h1 className="product-detail__title">{product.name}</h1>

              <div className="product-detail__meta">
                <StarRating rating={product.rating} />
                <span className={'stock-status stock-status--' + status.code}>{status.label}</span>
                <span className="product-detail__stock">Остаток: {product.quantity} шт.</span>
              </div>

              <p className="product-detail__price">
                {formatPrice(product.price)}
                {product.oldPrice > 0 && (
                  <span className="product-card__old-price">
                    {formatPrice(product.oldPrice)}
                  </span>
                )}
              </p>

              {discountInfo && (
                <p className="product-detail__discount">
                  Скидка {discountPercent}% — вы экономите {formatPrice(discountInfo.saved)}
                </p>
              )}

              <p className="product-detail__description">{product.description}</p>

              <div className="product-detail__actions">
                <button
                  className="btn btn--primary"
                  type="button"
                  onClick={() => addItem(product)}
                  disabled={!product.isAvailable}
                >
                  {!product.isAvailable
                    ? 'Нет в наличии'
                    : isInCart(product.id) ? 'В корзине ✓' : 'В корзину'}
                </button>
                {/* Модальное окно быстрого заказа (фича 8) */}
                <button
                  className="btn btn--ghost"
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  disabled={!product.isAvailable}
                >
                  Заказать в 1 клик
                </button>
              </div>
            </div>
          </div>

          <div className="product-extra">
            {/* Список особенностей */}
            <div className="product-features">
              <h2 className="section-title">// особенности</h2>
              <ul className="product-features__list">
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            {/* Таблица характеристик — адаптивная (задание) */}
            <div className="product-specs">
              <h2 className="section-title">// характеристики</h2>
              <div className="table-wrap">
                <table className="data-table">
                  <caption className="visually-hidden">
                    Таблица характеристик товара {product.name}
                  </caption>
                  <tbody>
                    {Object.entries(product.specs).map(([key, value]) => (
                      <tr key={key}>
                        <th scope="row">{key}</th>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Похожие товары */}
          {related.length > 0 && (
            <div className="related">
              <h2 className="section-title">// из этой категории</h2>
              <div className="products-grid">
                {related.map((item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                    onAddToCart={addItem}
                    isAdded={isInCart(item.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Модальное окно рендерится только когда открыто */}
      {isModalOpen && (
        <ProductModal product={product} onClose={() => setIsModalOpen(false)} />
      )}
    </main>
  );
}
