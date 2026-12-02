import { useState } from 'react';
import faqItems from '../data/faq.js';

/**
 * FaqPage — страница вопросов и ответов (аналог faq.html).
 * Аккордеон (фича 12): открыта одна панель, повторный клик закрывает.
 *
 * ARIA: aria-expanded на кнопке говорит скринридеру, раскрыт ли вопрос;
 * панель скрыта из дерева доступности через hidden.
 */
export default function FaqPage() {
  document.title = 'FAQ — ShopProject';

  // id открытого вопроса (null — всё закрыто)
  const [openId, setOpenId] = useState(null);

  const toggleQuestion = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="section-label">// faq</p>
          <h1 className="page-hero__title">Частые вопросы</h1>
          <p className="page-hero__text">
            Всё про заказ, доставку, промокод и статусы товаров.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="faq-list">
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div className={'faq-item' + (isOpen ? ' faq-item--open' : '')} key={item.id}>
                  <button
                    className="faq-item__question"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleQuestion(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {/* hidden — панель не видна и не озвучивается, когда закрыта */}
                  {isOpen && <p className="faq-item__answer">{item.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
