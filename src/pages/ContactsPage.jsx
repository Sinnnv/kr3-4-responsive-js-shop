import { useState } from 'react';
import { formatPrice } from '../utils/shop-logic.js';

/**
 * ContactsPage — страница контактов (аналог contacts.html исходного сайта).
 * Слева — реквизиты в терминальном стиле, справа — форма обратной
 * связи с валидацией (фича 10).
 */
export default function ContactsPage() {
  document.title = 'Контакты — ShopProject';

  const [values, setValues] = useState({ name: '', email: '', topic: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  /** Валидация поля формы. */
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return value.trim().length >= 2 ? '' : 'Имя — минимум 2 символа';
      case 'email':
        // простая проверка: есть @ и точка после него
        return /^\S+@\S+\.\S+$/.test(value) ? '' : 'Введите корректный e-mail';
      case 'topic':
        return value === '' ? 'Выберите тему обращения' : '';
      case 'message':
        return value.trim().length >= 10 ? '' : 'Сообщение — минимум 10 символов';
      default:
        return '';
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      topic: validateField('topic', values.topic),
      message: validateField('message', values.message)
    };
    setErrors(nextErrors);
    // логическое И: пустых ошибок быть не должно
    if (!nextErrors.name && !nextErrors.email && !nextErrors.topic && !nextErrors.message) {
      setIsSent(true);
      console.log('Обращение отправлено:', values.name, values.email, values.topic);
    }
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="section-label">// контакты</p>
          <h1 className="page-hero__title">Контакты</h1>
          <p className="page-hero__text">
            Напишите нам — отвечаем в рабочее время, обычно в течение пары часов.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contacts-layout">

          {/* ======== Реквизиты ======== */}
          <aside className="contact-info" aria-label="Контактная информация">
            <ul className="contact-info__list">
              <li className="contact-info__item">
                <span className="contact-info__key">$ телефон</span>
                <a href="tel:+74951234567" className="contact-info__value">+7 (495) 123-45-67</a>
              </li>
              <li className="contact-info__item">
                <span className="contact-info__key">$ почта</span>
                <a href="mailto:help@shopproject.ru" className="contact-info__value">help@shopproject.ru</a>
              </li>
              <li className="contact-info__item">
                <span className="contact-info__key">$ адрес</span>
                <span className="contact-info__value">Москва, Пресненская наб., 12, БЦ «Федерация»</span>
              </li>
              <li className="contact-info__item">
                <span className="contact-info__key">$ часы</span>
                <span className="contact-info__value">Пн–Пт 10:00–19:00, Сб 11:00–16:00</span>
              </li>
              <li className="contact-info__item">
                <span className="contact-info__key">$ мин_заказ</span>
                <span className="contact-info__value">{formatPrice(700)}</span>
              </li>
            </ul>
          </aside>

          {/* ======== Форма обратной связи ======== */}
          <div className="contacts-form-block">
            <h2 className="contacts-form-block__title">// обратная связь</h2>

            {isSent ? (
              <div className="form-success" role="status">
                <p className="form-success__title">$ message sent!</p>
                <p className="form-success__text">
                  Спасибо, {values.name}! Ответ придёт на {values.email} в течение рабочего дня.
                </p>
                <button
                  className="button button--primary"
                  type="button"
                  onClick={() => {
                    setIsSent(false);
                    setValues({ name: '', email: '', topic: '', message: '' });
                  }}
                >
                  Написать ещё
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={handleSubmit} noValidate>
                <div className="form__grid">
                  <div className="form__field">
                    <label className="form__label" htmlFor="contact-name">Имя</label>
                    <input
                      className={'form__input' + (errors.name ? ' form__input--error' : '')}
                      id="contact-name"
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
                    <label className="form__label" htmlFor="contact-email">E-mail</label>
                    <input
                      className={'form__input' + (errors.email ? ' form__input--error' : '')}
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="example@mail.ru"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                    />
                    {errors.email && <p className="form__error" role="alert">{errors.email}</p>}
                  </div>
                </div>

                <div className="form__field">
                  <label className="form__label" htmlFor="contact-topic">Тема обращения</label>
                  <select
                    className={'form__input' + (errors.topic ? ' form__input--error' : '')}
                    id="contact-topic"
                    name="topic"
                    value={values.topic}
                    onChange={handleChange}
                  >
                    <option value="">Выберите тему</option>
                    <option value="order">Заказ и доставка</option>
                    <option value="return">Возврат товара</option>
                    <option value="cooperation">Сотрудничество</option>
                    <option value="other">Другое</option>
                  </select>
                  {errors.topic && <p className="form__error" role="alert">{errors.topic}</p>}
                </div>

                <div className="form__field">
                  <label className="form__label" htmlFor="contact-message">Сообщение</label>
                  <textarea
                    className={'form__input form__textarea' + (errors.message ? ' form__input--error' : '')}
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Опишите вопрос подробно"
                    value={values.message}
                    onChange={handleChange}
                  ></textarea>
                  {errors.message && <p className="form__error" role="alert">{errors.message}</p>}
                </div>

                <div className="form__actions">
                  <button className="button button--primary" type="submit">Отправить</button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
