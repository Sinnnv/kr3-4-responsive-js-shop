import { useEffect, useState } from 'react';

/**
 * BackToTop — кнопка «наверх» (фича 11).
 * Появляется после 400 пикселей прокрутки, плавно поднимает наверх.
 */
export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // слушаем прокрутку и показываем кнопку после 400px
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // начальное состояние при загрузке

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className={'back-to-top' + (isVisible ? ' back-to-top--visible' : '')}
      type="button"
      onClick={scrollToTop}
      tabIndex={isVisible ? 0 : -1}
      aria-label="Вернуться к началу страницы"
    >
      ↑ top
    </button>
  );
}
