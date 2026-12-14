import { MotionConfig } from 'framer-motion';
import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EducationPage from './pages/EducationPage';
import RealEstatePage from './pages/RealEstatePage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/real-estate" element={<RealEstatePage />} />

        {/* Legacy static URL redirects */}
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/education.html" element={<Navigate to="/education" replace />} />
        <Route path="/real-estate.html" element={<Navigate to="/real-estate" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MotionConfig>
  );
}
