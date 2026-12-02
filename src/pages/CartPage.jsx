import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice, calculateCartTotal } from '../utils/shop-logic.js';

/**
 * CartPage — корзина и оформление заказа (фичи 5, 6, 10, 13).
 *
 * Задания, которые здесь видны:
 *   - адаптивная таблица корзины: на телефоне строки таблицы
 *     превращаются в карточки (CSS, блок .table-wrap);
 *   - адаптивная форма заказа;
 *   - арифметика: цена × количество, промокод, доставка, итог.
 */
export default function CartPage() {
  const { items, changeQuantity, removeItem, clearCart } = useCart();

  // --- фича 6: промокод ---
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null); // {code, percent}
  const [promoError, setPromoError] = useState('');

  // --- фича 13: способ доставки ---
  const [delivery, setDelivery] = useState('pickup'); // 'pickup' | 'courier'

  // --- фича 10: форма заказа с валидацией ---
  const [order, setOrder] = useState({ name: '', phone: '', address: '', agreement: false });
  const [orderErrors, setOrderErrors] = useState({});
  const [isOrderSent, setIsOrderSent] = useState(false);
  // сумма, зафиксированная в момент оформления — корзина после этого очищается,
  // поэтому итог нужно сохранить, иначе в сообщении будет 0
  const [sentTotal, setSentTotal] = useState(0);

  document.title = 'Корзина — ShopProject';

  // стоимость доставки: сравнение строк + тернарный оператор
  const deliveryCost = delivery === 'courier' ? 300 : 0;
  // скидка промокода в процентах (0, если не применён)
  const promoPercent = appliedPromo ? appliedPromo.percent : 0;
  // все суммы считает функция из shop-logic.js
  const totals = calculateCartTotal(items, promoPercent, deliveryCost);

  /** Применить промокод: сравнение строк со знаком ===. */
  const applyPromo = (event) => {
    event.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'SHOP10') {
      setAppliedPromo({ code: code, percent: 10 });
      setPromoError('');
    } else {
      setAppliedPromo(null);
      setPromoError('Такого промокода нет. Попробуйте SHOP10');
    }
  };

  /** Валидация одного поля формы заказа. */
  const validateOrderField = (name, value) => {
    if (name === 'name') {
      return value.trim().length >= 2 ? '' : 'Имя — минимум 2 символа';
    }
    if (name === 'phone') {
      const digits = value.replace(/\D/g, '');
      return (digits.length >= 10 && digits.length <= 12) ? '' : 'Введите 10–12 цифр телефона';
    }
    if (name === 'address') {
      return delivery === 'courier' && value.trim().length < 5
        ? 'Укажите адрес для курьера'
        : '';
    }
    return '';
  };

  const handleOrderChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setOrder((previous) => ({ ...previous, [name]: nextValue }));
    if (orderErrors[name]) {
      setOrderErrors((previous) => ({ ...previous, [name]: validateOrderField(name, nextValue) }));
    }
  };

  const handleOrderSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {
      name: validateOrderField('name', order.name),
      phone: validateOrderField('phone', order.phone),
      address: validateOrderField('address', order.address)
    };
    setOrderErrors(nextErrors);
    // логическое И: форма отправляется, только если все проверки пройдены
    if (!nextErrors.name && !nextErrors.phone && !nextErrors.address && order.agreement) {
      setSentTotal(totals.total); // фиксируем сумму ДО очистки корзины
      setIsOrderSent(true);
      clearCart();
      console.log('Заказ отправлен:', order.name, order.phone, 'итог', totals.total, 'руб.');
    }
  };

  /* ======== Пустая корзина ======== */
  if (items.length === 0 && !isOrderSent) {
    return (
      <main className="section">
        <div className="container cart-empty">
          <h1 className="section-title">$ cart — пусто</h1>
          <p className="section-text">
            В корзине пока ничего нет. Загляните в каталог — там 6 товаров
            и промокод SHOP10 на первый заказ.
          </p>
          <Link className="btn btn--primary" to="/catalog">Перейти в каталог</Link>
        </div>
      </main>
    );
  }

  /* ======== Успешный заказ ======== */
  if (isOrderSent) {
    return (
      <main className="section">
        <div className="container cart-success">
          <h1 className="section-title">$ order sent!</h1>
          <p className="form-success__text">
            Заказ на {formatPrice(sentTotal)} оформлен. Мы позвоним по номеру{' '}
            {order.phone} в течение часа. Корзина очищена.
          </p>
          <Link className="btn btn--primary" to="/catalog">Продолжить покупки</Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="section-label">// корзина</p>
          <h1 className="page-hero__title">Корзина</h1>
          <p className="page-hero__text">
            Проверьте количество, примените промокод и заполните форму заказа.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container cart-layout">

          {/* ======== Таблица корзины (адаптивная) ======== */}
          <div className="cart-table-block">
            <h2 className="cart-table-block__title">// товары</h2>
            {/* .table-wrap даёт горизонтальную прокрутку на средних экранах,
                а на телефонах CSS превращает строки в карточки */}
            <div className="table-wrap">
              <table className="data-table cart-table">
                <thead>
                  <tr>
                    <th scope="col">Товар</th>
                    <th scope="col">Цена</th>
                    <th scope="col">Количество</th>
                    <th scope="col">Сумма</th>
                    <th scope="col"><span className="visually-hidden">Удалить</span></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td data-label="Товар">
                        <div className="cart-product">
                          <img
                            className="cart-product__img"
                            src={item.image}
                            alt={item.name + ' — фото товара'}
                            width="64"
                            height="38"
                            loading="lazy"
                          />
                          <Link to={'/product/' + item.id} className="cart-product__name">
                            {item.name}
                          </Link>
                        </div>
                      </td>
                      <td data-label="Цена">{formatPrice(item.price)}</td>
                      <td data-label="Количество">
                        <div className="quantity-controls">
                          <button
                            className="quantity-controls__button"
                            type="button"
                            onClick={() => changeQuantity(item.id, -1)}
                            aria-label={'Уменьшить количество товара ' + item.name}
                          >−</button>
                          <span className="quantity-controls__value" aria-live="polite">
                            {item.quantity}
                          </span>
                          <button
                            className="quantity-controls__button"
                            type="button"
                            onClick={() => changeQuantity(item.id, 1)}
                            aria-label={'Увеличить количество товара ' + item.name}
                          >+</button>
                        </div>
                      </td>
                      {/* арифметика: цена × количество */}
                      <td data-label="Сумма">{formatPrice(item.price * item.quantity)}</td>
                      <td data-label="Удалить">
                        <button
                          className="cart-remove"
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={'Удалить товар ' + item.name + ' из корзины'}
                        >×</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ======== Итоги и промокод ======== */}
          <aside className="cart-summary" aria-label="Итоги заказа">
            <h2 className="cart-summary__title">// итоги</h2>

            <form className="promo-form" onSubmit={applyPromo}>
              <label className="form__label" htmlFor="promo-input">Промокод</label>
              <div className="promo-form__row">
                <input
                  id="promo-input"
                  className="form__input"
                  type="text"
                  placeholder="SHOP10"
                  value={promoCode}
                  onChange={(event) => setPromoCode(event.target.value)}
                />
                <button className="button button--ghost" type="submit">Применить</button>
              </div>
              {appliedPromo && (
                <p className="promo-form__ok" role="status">
                  Промокод {appliedPromo.code} применён: −{appliedPromo.percent}%
                </p>
              )}
              {promoError && <p className="form__error" role="alert">{promoError}</p>}
            </form>

            <dl className="totals">
              <div className="totals__row">
                <dt>Товары</dt>
                <dd>{formatPrice(totals.subtotal)}</dd>
              </div>
              <div className="totals__row totals__row--discount">
                <dt>Скидка промокода</dt>
                <dd>−{formatPrice(totals.discount)}</dd>
              </div>
              <div className="totals__row">
                <dt>Доставка</dt>
                <dd>{totals.delivery === 0 ? 'бесплатно' : formatPrice(totals.delivery)}</dd>
              </div>
              <div className="totals__row totals__row--total">
                <dt>Итого</dt>
                <dd>{formatPrice(totals.total)}</dd>
              </div>
            </dl>
          </aside>

          {/* ======== Форма заказа (адаптивная) ======== */}
          <div className="cart-order">
            <h2 className="cart-order__title">// оформление</h2>

            <form className="form form--order" onSubmit={handleOrderSubmit} noValidate>
              <div className="form__grid">
                <div className="form__field">
                  <label className="form__label" htmlFor="order-name">Имя</label>
                  <input
                    className={'form__input' + (orderErrors.name ? ' form__input--error' : '')}
                    id="order-name"
                    name="name"
                    type="text"
                    placeholder="Как к вам обращаться"
                    autoComplete="name"
                    value={order.name}
                    onChange={handleOrderChange}
                  />
                  {orderErrors.name && <p className="form__error" role="alert">{orderErrors.name}</p>}
                </div>

                <div className="form__field">
                  <label className="form__label" htmlFor="order-phone">Телефон</label>
                  <input
                    className={'form__input' + (orderErrors.phone ? ' form__input--error' : '')}
                    id="order-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="+7 (900) 000-00-00"
                    autoComplete="tel"
                    value={order.phone}
                    onChange={handleOrderChange}
                  />
                  {orderErrors.phone && <p className="form__error" role="alert">{orderErrors.phone}</p>}
                </div>
              </div>

              <div className="form__field">
                <label className="form__label" htmlFor="order-address">Адрес доставки</label>
                <input
                  className={'form__input' + (orderErrors.address ? ' form__input--error' : '')}
                  id="order-address"
                  name="address"
                  type="text"
                  placeholder={delivery === 'courier' ? 'Улица, дом, квартира' : 'Пункт самовывоза: Пресненская наб., 12'}
                  autoComplete="street-address"
                  value={order.address}
                  onChange={handleOrderChange}
                />
                {orderErrors.address && <p className="form__error" role="alert">{orderErrors.address}</p>}
              </div>

              {/* Способ доставки: radio-группа, итог пересчитывается сам */}
              <fieldset className="delivery-group">
                <legend className="form__label">Доставка</legend>
                <label className="filters__option">
                  <input
                    type="radio"
                    name="delivery"
                    value="pickup"
                    checked={delivery === 'pickup'}
                    onChange={(event) => setDelivery(event.target.value)}
                  />
                  Самовывоз — бесплатно
                </label>
                <label className="filters__option">
                  <input
                    type="radio"
                    name="delivery"
                    value="courier"
                    checked={delivery === 'courier'}
                    onChange={(event) => setDelivery(event.target.value)}
                  />
                  Курьер по Москве — 300 руб.
                </label>
              </fieldset>

              <div className="form__field form__field--checkbox">
                <label className="form__label form__label--checkbox">
                  <input
                    type="checkbox"
                    name="agreement"
                    checked={order.agreement}
                    onChange={handleOrderChange}
                  />
                  Согласен на обработку персональных данных
                </label>
              </div>

              <div className="form__actions">
                <button className="button button--primary" type="submit">
                  Оформить за {formatPrice(totals.total)}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
