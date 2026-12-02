import { useEffect, useRef, useState } from 'react';
import { formatPrice } from '../utils/shop-logic.js';

/**
 * ProductModal — модальное окно «Заказ в 1 клик» (фича 8).
 *
 * Закрывается: крестиком, клавишей Escape, кликом по затемнению.
 * Внутри — форма с валидацией (имя, телефон, согласие).
 *
 * ARIA: role="dialog", aria-modal="true" и aria-labelledby —
 * это действительно нужно: окно перехватывает весь экран
 * и скринридер должен объявить его как диалог с заголовком.
 *
 * @param {{product: object, onClose: Function}} props
 */
export default function ProductModal({ product, onClose }) {
  const [values, setValues] = useState({ name: '', phone: '', agreement: false });
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);
  const closeButtonRef = useRef(null);

  // Закрытие по Escape + блокировка прокрутки страницы под окном
  useEffect(() => {
    const handleKeydown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeydown);
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus(); // фокус сразу в окне — доступность с клавиатуры

    return () => {
      document.removeEventListener('keydown', handleKeydown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  /** Валидация одного поля (та же логика, что на больших формах). */
  const validateField = (name, value) => {
    if (name === 'name') {
      return value.trim().length >= 2 ? '' : 'Имя — минимум 2 символа';
    }
    if (name === 'phone') {
      const digits = value.replace(/\D/g, '');
      return (digits.length >= 10 && digits.length <= 12) ? '' : 'Введите 10–12 цифр телефона';
    }
    return '';
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setValues((previous) => ({ ...previous, [name]: nextValue }));
    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: validateField(name, nextValue) }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {
      name: validateField('name', values.name),
      phone: validateField('phone', values.phone)
    };
    setErrors(nextErrors);
    if (!nextErrors.name && !nextErrors.phone && values.agreement) {
      setIsSent(true);
      console.log('Заказ в 1 клик:', product.name, values.name, values.phone);
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal__head">
          <h2 className="modal__title" id="order-modal-title">Заказ в 1 клик</h2>
          <button
            ref={closeButtonRef}
            className="modal__close"
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно заказа"
          >
            ×
          </button>
        </header>

        {isSent ? (
          /* Успешная «отправка» — бэкенда в учебном проекте нет */
          <div className="form-success" role="status">
            <p className="form-success__title">$ order sent!</p>
            <p className="form-success__text">
              Заявка на «{product.name}» принята. Менеджер перезвонит в течение часа.
            </p>
            <button className="button button--primary" type="button" onClick={onClose}>
              Отлично
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit} noValidate>
            <p className="modal__product">
              <span>{product.name}</span>
              <strong>{formatPrice(product.price)}</strong>
            </p>

            <div className="form__field">
              <label className="form__label" htmlFor="modal-name">Имя</label>
              <input
                className={'form__input' + (errors.name ? ' form__input--error' : '')}
                id="modal-name"
                name="name"
                type="text"
                placeholder="Как к вам обращаться"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
              />
              {errors.name && <p className="form__error" role="alert">{errors.name}</p>}
            </div>

            <div className="form__field">
              <label className="form__label" htmlFor="modal-phone">Телефон</label>
              <input
                className={'form__input' + (errors.phone ? ' form__input--error' : '')}
                id="modal-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                placeholder="+7 (900) 000-00-00"
                autoComplete="tel"
                value={values.phone}
                onChange={handleChange}
              />
              {errors.phone && <p className="form__error" role="alert">{errors.phone}</p>}
            </div>

            <div className="form__field form__field--checkbox">
              <label className="form__label form__label--checkbox">
                <input
                  type="checkbox"
                  name="agreement"
                  checked={values.agreement}
                  onChange={handleChange}
                />
                Согласен на обработку данных
              </label>
            </div>

            <div className="form__actions">
              <button className="button button--primary" type="submit">Отправить заказ</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
