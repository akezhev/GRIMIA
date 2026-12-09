// src/context/BookingContext.jsx
import { createContext, useState, useContext } from 'react';

// Создаем контекст
const BookingContext = createContext();

// Хук для удобного использования контекста в компонентах
export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  // Состояние всей корзины/записи
  const [bookingData, setBookingData] = useState({
    petType: null,
    petWeight: null,
    services: [], // Массив выбранных услуг
    specialist: null,
    dateTime: null,
    clientInfo: { name: '', phone: '', petName: '', comment: '' }
  });

  // Функция для обновления данных (частичное обновление)
  const updateBooking = (newData) => {
    setBookingData((prev) => ({ ...prev, ...newData }));
  };

  return (
    <BookingContext.Provider value={{ bookingData, updateBooking }}>
      {children}
    </BookingContext.Provider>
  );
};