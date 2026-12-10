import { useNavigate } from 'react-router-dom';

export const Placeholder = ({ title }) => {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>{title}</h2>
      <p style={{ marginTop: '20px', color: 'var(--color-text-muted)' }}>
        Этот экран находится в разработке. Скоро здесь появится функционал.
      </p>

      {/* Оставляем только кнопку НАЗАД */}
      <div className="navigation-buttons" style={{ justifyContent: 'center', marginTop: '30px' }}>
        <button className="btn-arrow secondary" onClick={() => navigate(-1)}>←</button>
      </div>
    </div>
  );
};