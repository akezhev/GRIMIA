// src/pages/Placeholder.jsx
import { useNavigate } from 'react-router-dom';

export const Placeholder = ({ title }) => {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>{title}</h2>
      <p style={{ marginTop: '20px', color: 'var(--color-text-muted)' }}>
        Этот экран находится в разработке. Скоро здесь появится функционал.
      </p>
      <div className="navigation-buttons" style={{ justifyContent: 'center', marginTop: '30px' }}>
        <button className="btn" onClick={() => navigate(-1)}>← Назад</button>
        <button className="btn" onClick={() => navigate(1)} style={{ marginLeft: '10px' }}>Далее →</button>
      </div>
    </div>
  );
};