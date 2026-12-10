import { Outlet, useLocation, Link } from 'react-router-dom';
import './Layout.css';

export const Layout = () => {
  const location = useLocation();

  const getStep = () => {
    if (location.pathname === '/') return 1;
    if (location.pathname.includes('weight')) return 2;
    if (location.pathname.includes('service')) return 3;
    if (location.pathname.includes('specialist')) return 5;
    if (location.pathname.includes('date')) return 6;
    if (location.pathname.includes('confirm')) return 7;
    return 1;
  };

  const currentStep = getStep();
  const totalSteps = 7;

  return (
    <div className="layout">

      <header className="site-header">
        <div className="header-image-container">

          <img src="/images/dog&cat.png" alt="Груминг" className="header-main-img" />

          {/* 2. Логотип (теперь внутри контейнера с картинкой) */}
          <Link to="/" className="logo-link">
            <img src="/images/logo.png" alt="Гримия" className="logo-img" />
          </Link>

          {/* 3. Кнопка "Подобрать уход" (только на главной) */}
          {location.pathname === '/' && (
            <button
              className="hero-btn text-italic"
              onClick={() => document.getElementById('pet-selection')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Подобрать уход
            </button>
          )}
        </div>
      </header>

      {/* Прогресс-бар */}
      <div className="progress-container">
        <span className="progress-text">Шаг {currentStep} из {totalSteps}</span>
        <div className="progress-bar-bg">
          {/* Генерируем 7 сегментов */}
          {[...Array(totalSteps)].map((_, index) => (
            <div
              key={index}
              // Если индекс текущего сегмента меньше текущего шага, он становится зеленым (active)
              className={`progress-segment ${index < currentStep ? 'active' : ''}`}
            ></div>
          ))}
        </div>
      </div>

      {/* Основной контент */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Подвал */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-left">
            <h3>Ждём вас в студии!</h3>
            <p>Краснодар, ул. Дзержинского, 93/1</p>
            <p>Вход со стороны ул. Дальней</p>
          </div>
          <div className="footer-right">
            <a href="tel:+79282829409" className="footer-phone">+7 (928) 282-94-09</a>
            <a href="#" className="footer-link">Открыты на Яндекс.Картах</a>
          </div>
        </div>
      </footer>
    </div>
  );
};