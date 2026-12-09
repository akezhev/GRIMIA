import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import './Home.css';

export const Home = () => {
  const navigate = useNavigate();
  const { updateBooking } = useBooking();

  const handlePetSelect = (petType) => {
    updateBooking({ petType });
    navigate('/weight');
  };

  return (
    <div className="home-page container" id="pet-selection">

      <h2 className="home-title">Для кого подберём уход?</h2>

      {/* Сетка выбора питомца */}
      <section className="pet-grid">
        {/* Собака */}
        <div className="pet-card" onClick={() => handlePetSelect('dog')}>
          <img src="/images/dog.png" alt="Собака" />
          <div className="pet-label text-italic">Собака</div>
        </div>

        {/* Кошка */}
        <div className="pet-card" onClick={() => handlePetSelect('cat')}>
          <img src="/images/cat.png" alt="Кошка" />
          <div className="pet-label text-italic">Кошка</div>
        </div>

        {/* Кролик (на всю ширину) */}
        <div className="pet-card wide" onClick={() => handlePetSelect('rabbit')}>
          <img src="/images/rabbit.png" alt="Кролик" />
          <div className="pet-label text-italic">Кролик</div>
        </div>
      </section>

      <div className="next-step-btn">
        <button className="btn-arrow" onClick={() => navigate('/weight')}>
          →
        </button>
      </div>
    </div>
  );
};