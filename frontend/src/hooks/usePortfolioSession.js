import { useEffect, useState } from 'react';

const PORTFOLIO_STORAGE_KEY = 'folioforge_portfolio_session';

function readPortfolioStorage() {
  try {
    const raw = sessionStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.portfolio || null;
  } catch {
    return null;
  }
}

export function usePortfolioSession() {
  const [portfolio, setPortfolio] = useState(readPortfolioStorage);

  useEffect(() => {
    try {
      if (portfolio) {
        sessionStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify({ portfolio }));
      } else {
        sessionStorage.removeItem(PORTFOLIO_STORAGE_KEY);
      }
    } catch {
      // Ignore quota errors
    }
  }, [portfolio]);

  const saveResult = (result) => {
    setPortfolio(result?.portfolio || null);
  };

  const resetPortfolio = () => {
    setPortfolio(null);
  };

  return {
    portfolio,
    saveResult,
    resetPortfolio,
  };
}
