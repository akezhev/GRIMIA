// src/pages/WeightStep/WeightStep.jsx
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import { WEIGHT_OPTIONS } from '../../utils/constants'; // Импортируем наши данные
import './WeightStep.css';

export const WeightStep = () => {
  const navigate = useNavigate();
  const { bookingData, updateBooking } = useBooking();

  // Берем нужный массив из справочника. Если тип не выбран (на всякий случай), берем собак.
  const currentOptions = WEIGHT_OPTIONS[bookingData.petType] || WEIGHT_OPTIONS.dog;

  const handleSelect = (weight) => {
    updateBooking({ petWeight: weight });
    navigate('/service');
  };

  return (
    <div className="container weight-page">
      <h2 className="page-title">
        Укажите вес {bookingData.petType === 'dog' ? 'собаки' : bookingData.petType === 'cat' ? 'кошки' : 'питомца'}:
      </h2>

      <div className="weight-grid">
        {currentOptions.map((option, index) => (
          <div key={index} className="weight-card" onClick={() => handleSelect(option.value)}>
            <div className="weight-image-wrapper">
              {/* Выводим картинку из справочника */}
              <img src={option.image} alt={option.value} />
            </div>
            <p>{option.value}</p>
          </div>
        ))}
      </div>

      {/* Кнопка "Назад" */}
      <div className="navigation-buttons">
        <button className="btn-arrow secondary" onClick={() => navigate(-1)}>←</button>
      </div>
    </div>
  );
};