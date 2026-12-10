import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, Check } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import './ServiceStep.css';

const DOG_SERVICES = [
  { id: 1, title: 'Подстричь собаку', desc: 'Комплексный уход с купанием и стрижкой.', price: 2900, time: '3 часа', details: ['Мытье', 'Сушка', 'Стрижка'] },
  { id: 2, title: 'Вычесать собаку', desc: 'Глубокое вычесывание, уход за шерстью.', price: 2300, time: '2 часа', details: ['Вычесывание'] },
  { id: 3, title: 'Почистить собаку', desc: 'Тримминг и уход за жесткой шерстью.', price: 3200, time: '3 часа', details: ['Тримминг'] },
];

export const ServiceStep = () => {
  const navigate = useNavigate();
  const { bookingData, updateBooking } = useBooking();

  const [expandedId, setExpandedId] = useState(null);

  const toggleAccordion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleSelect = (service) => {
    // Сохраняем услугу и сразу переходим дальше
    updateBooking({ services: [service] });
    navigate('/specialist');
  };

  return (
    <div className="container service-page">
      <h2 className="page-title">
        Выберите уход для {bookingData.petType === 'dog' ? 'собак' : 'животных'} {bookingData.petWeight ? `(${bookingData.petWeight})` : ''}:
      </h2>

      <div className="accordion-list">
        {DOG_SERVICES.map((service) => (
          <div key={service.id} className="accordion-item">
            <div className="accordion-header" onClick={() => handleSelect(service)}>
              <div className="radio-circle"></div>

              <div className="service-info">
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
              </div>

              <div className="service-meta">
                <span className="price">{service.price}₽</span>
                <span className="time">{service.time}</span>
              </div>

              <button
                className="expand-btn"
                onClick={(e) => { e.stopPropagation(); toggleAccordion(service.id); }}
              >
                {expandedId === service.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>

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

      {/* Оставляем только кнопку НАЗАД */}
      <div className="navigation-buttons">
        <button className="btn-arrow secondary" onClick={() => navigate(-1)}>←</button>
      </div>
    </div>
  );
};