// src/components/RouteChangeLoaderWrapper.jsx
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PreloaderBetweenPage from './PreloaderBetweenPage';

const RouteChangeLoaderWrapper = ({ children }) => {
  const location = useLocation();
  const [showLoader, setShowLoader] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    setShowLoader(true);
    setFadeOut(false);

    const timeout1 = setTimeout(() => {
      setFadeOut(true);
    }, 2000); // Start fading out after 2s

    const timeout2 = setTimeout(() => {
      setShowLoader(false);
    }, 3000); // Fully remove after 3s

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, [location.pathname]);

  return (
    <>
      {showLoader && <PreloaderBetweenPage fadeOut={fadeOut} />}
      {children}
    </>
  );
};

export default RouteChangeLoaderWrapper;
