import { useEffect, useState } from 'react';

const PORTFOLIO_STORAGE_KEY = 'folioforge_portfolio_session';
const USER_PHOTO_STORAGE_KEY = 'folioforge_user_photo';

function readJsonStorage(key) {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function readStringStorage(key) {
  try {
    return sessionStorage.getItem(key) || '';
  } catch {
    return '';
  }
}

export function usePortfolioSession() {
  const [sessionData, setSessionData] = useState(() => readJsonStorage(PORTFOLIO_STORAGE_KEY));
  const [userPhoto, setUserPhotoState] = useState(() => readStringStorage(USER_PHOTO_STORAGE_KEY));

  useEffect(() => {
    try {
      if (sessionData) {
        sessionStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(sessionData));
      } else {
        sessionStorage.removeItem(PORTFOLIO_STORAGE_KEY);
      }
    } catch {
      // Ignore quota errors
    }
  }, [sessionData]);

  const setUserPhoto = (dataUrl) => {
    setUserPhotoState(dataUrl || '');
    try {
      if (dataUrl) {
        sessionStorage.setItem(USER_PHOTO_STORAGE_KEY, dataUrl);
      } else {
        sessionStorage.removeItem(USER_PHOTO_STORAGE_KEY);
      }
    } catch {
      // Ignore quota errors
    }
  };

  const saveResult = (result) => {
    setSessionData({
      portfolio: result.portfolio,
      pdfPhotoDataUrl: result.photoDataUrl || '',
    });
  };

  const resetPortfolio = () => {
    setSessionData(null);
  };

  const activePhoto = userPhoto || sessionData?.pdfPhotoDataUrl || '';

  return {
    portfolio: sessionData?.portfolio || null,
    activePhoto,
    userPhoto,
    setUserPhoto,
    saveResult,
    resetPortfolio,
  };
}
