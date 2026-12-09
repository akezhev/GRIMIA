import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import { Layout } from './components/layout/Layout';

// Импорт готовых страниц
import { Home } from './pages/Home/Home';
import { WeightStep } from './pages/WeightStep/WeightStep';
import { ServiceStep } from './pages/ServiceStep/ServiceStep';

// Импорт заглушки
import { Placeholder } from './pages/Placeholder';

function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="weight" element={<WeightStep />} />
            <Route path="service" element={<ServiceStep />} />

            {/* Временно используем заглушку для остальных шагов */}
            <Route path="specialist" element={<Placeholder title="Выбор специалиста" />} />
            <Route path="date" element={<Placeholder title="Выбор даты и времени" />} />
            <Route path="confirm" element={<Placeholder title="Подтверждение записи" />} />
            <Route path="success" element={<Placeholder title="Вы успешно записаны!" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  );
}

export default App;