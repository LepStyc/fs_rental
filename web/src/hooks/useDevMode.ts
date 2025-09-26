import { useEffect, useState } from 'react';

export const useDevMode = () => {
  const [isDevMode, setIsDevMode] = useState(false);

  useEffect(() => {
    setIsDevMode(process.env.NODE_ENV === 'development');
  }, []);

  return isDevMode;
};