import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { generatePortfolio } from './api/portfolioApi.js';
import { useTheme } from './hooks/useTheme.js';
import { usePortfolioSession } from './hooks/usePortfolioSession.js';
import { useLenis } from './hooks/useLenis.js';
import ScrollProgressBar from './components/ScrollProgressBar.jsx';
import LandingPage from './pages/LandingPage.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { portfolio, saveResult, resetPortfolio } = usePortfolioSession();
  const { scrollToTarget } = useLenis(Boolean(portfolio));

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
      <ScrollProgressBar />
      {portfolio ? (
        <PortfolioPage
          portfolio={portfolio}
          theme={theme}
          onToggleTheme={toggleTheme}
          onReset={handleReset}
          onScrollToTarget={scrollToTarget}
        />
      ) : (
        <LandingPage
          theme={theme}
          onToggleTheme={toggleTheme}
          onUploadResume={handleUploadResume}
          isLoading={isLoading}
          error={error}
          onScrollToTarget={scrollToTarget}
        />
      )}
    </MotionConfig>
  );
}
