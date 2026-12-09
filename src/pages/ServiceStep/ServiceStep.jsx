// src/pages/ServiceStep/ServiceStep.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, Check } from 'lucide-react';
// ИСПРАВЛЕНО: Путь к контексту теперь на две папки выше (../../), так как мы лежим в pages/ServiceStep/
import { useBooking } from '../../context/BookingContext';
import './ServiceStep.css';

// Данные для примера (в реальном проекте придут с бэкенда)
const DOG_SERVICES = [
  { id: 1, title: 'Подстричь собаку', desc: 'Комплексный уход с купанием и стрижкой.', price: 2900, time: '3 часа', details: ['Мытье', 'Сушка', 'Стрижка'] },
  { id: 2, title: 'Вычесать собаку', desc: 'Глубокое вычесывание, уход за шерстью.', price: 2300, time: '2 часа', details: ['Вычесывание'] },
  { id: 3, title: 'Почистить собаку', desc: 'Тримминг и уход за жесткой шерстью.', price: 3200, time: '3 часа', details: ['Тримминг'] },
];

// ИСПРАВЛЕНО: Переименовали компонент в ServiceStep, как ожидает App.jsx
export const ServiceStep = () => {
  const navigate = useNavigate();
  // Достаем bookingData, чтобы динамически показывать заголовок (вес и породу)
  const { bookingData, updateBooking } = useBooking();

  const [selectedService, setSelectedService] = useState(null);
  const [expandedId, setExpandedId] = useState(null); // Для аккордеона

  const toggleAccordion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleSelect = (service) => {
    setSelectedService(service.id);
    updateBooking({ services: [service] }); // Сохраняем услугу в глобальное состояние
  };

  const handleNext = () => {
    if (selectedService) {
      navigate('/specialist'); // Переход к следующему шагу
    } else {
      alert('Пожалуйста, выберите услугу');
    }
  };

  return (
    <div className="container service-page">
      {/* Сделали заголовок динамическим, используя данные из предыдущего шага */}
      <h2 className="page-title">
        Выберите уход для {bookingData.petType === 'dog' ? 'собак' : 'животных'} {bookingData.petWeight ? `(${bookingData.petWeight})` : ''}:
      </h2>

      <div className="accordion-list">
        {DOG_SERVICES.map((service) => (
          <div key={service.id} className={`accordion-item ${selectedService === service.id ? 'selected' : ''}`}>
            {/* Заголовок карточки */}
            <div className="accordion-header" onClick={() => handleSelect(service)}>
              <div className="radio-circle">
                {selectedService === service.id && <Check size={14} color="white" />}
              </div>
              <div className="service-info">
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
              </div>
              <div className="service-meta">
                <span className="price">{service.price}₽</span>
                <span className="time">{service.time}</span>
              </div>
              {/* Кнопка раскрытия деталей */}
              <button
                className="expand-btn"
                onClick={(e) => { e.stopPropagation(); toggleAccordion(service.id); }}
              >
                {expandedId === service.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>

            {/* Выпадающий список */}
            {expandedId === service.id && (
              <div className="accordion-body">
                <p><strong>Что входит в уход:</strong></p>
                <ul>
                  {service.details.map((detail, idx) => <li key={idx}>{detail}</li>)}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Навигация */}
      <div className="navigation-buttons">
        <button className="btn-arrow secondary" onClick={() => navigate(-1)}>←</button>
        <button className="btn-arrow" onClick={handleNext}>→</button>
      </div>
    </div>
  );
};