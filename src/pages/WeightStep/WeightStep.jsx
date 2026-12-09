// src/pages/WeightStep/WeightStep.jsx
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import './WeightStep.css';

export const WeightStep = () => {
  const navigate = useNavigate();
  const { bookingData, updateBooking } = useBooking();

  // Функция возвращает массив доступных весов в зависимости от выбранного питомца
  const getWeightOptions = () => {
    if (bookingData.petType === 'dog') return ['до 5 кг', 'до 10 кг', 'до 15 кг', 'до 25 кг', 'до 40 кг', 'от 40 кг'];
    if (bookingData.petType === 'cat') return ['до 5 кг', 'до 10 кг', 'от 10 кг'];
    if (bookingData.petType === 'rabbit') return ['до 2 кг', 'от 2 кг'];
    return ['до 5 кг', 'до 10 кг']; // Дефолт, если тип не выбран
  };

  const handleSelect = (weight) => {
    updateBooking({ petWeight: weight }); // Сохраняем вес в глобальный контекст
    navigate('/service'); // Переходим к выбору услуг
  };

  return (
    <div className="container weight-page">
      <h2 className="page-title">Укажите вес питомца:</h2>

      <div className="weight-grid">
        {getWeightOptions().map((weight, index) => (
          <div key={index} className="weight-card" onClick={() => handleSelect(weight)}>
            {/* Картинка-заглушка. В будущем замените на ваши фото с макета */}
            <div className="weight-image-wrapper">
              <img src={`https://placehold.co/150x200/7d8e71/FFF?text=${weight}`} alt={weight} />
            </div>
            <p>{weight}</p>
          </div>
        ))}
      </div>

      <div className="navigation-buttons">
        <button className="btn-arrow secondary" onClick={() => navigate(-1)}>←</button>
      </div>
    </div>
  );
};