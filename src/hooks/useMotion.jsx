import { createContext, useContext } from 'react';

const MotionContext = createContext({
  reducedMotion: false,
});

export function MotionProvider({ children }) {
  return (
    <MotionContext.Provider value={{ reducedMotion: false }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
