import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { generatePortfolio } from './api/portfolioApi.js';
import { useTheme } from './hooks/useTheme.js';
import { usePortfolioSession } from './hooks/usePortfolioSession.js';
import LandingPage from './pages/LandingPage.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    portfolio,
    activePhoto,
    userPhoto,
    setUserPhoto,
    saveResult,
    resetPortfolio,
  } = usePortfolioSession();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUploadResume = async (file) => {
    setError('');
    setIsLoading(true);
    try {
      const result = await generatePortfolio(file);
      saveResult(result);
    } catch (err) {
      setError(err.message || 'Failed to generate portfolio.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setError('');
    resetPortfolio();
  };

  return (
    <MotionConfig reducedMotion="user">
      {portfolio ? (
        <PortfolioPage
          portfolio={portfolio}
          photoDataUrl={activePhoto}
          theme={theme}
          onToggleTheme={toggleTheme}
          onReset={handleReset}
        />
      ) : (
        <LandingPage
          theme={theme}
          onToggleTheme={toggleTheme}
          onUploadResume={handleUploadResume}
          userPhoto={userPhoto}
          onChangeUserPhoto={setUserPhoto}
          isLoading={isLoading}
          error={error}
        />
      )}
    </MotionConfig>
  );
}
