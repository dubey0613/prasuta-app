import React, { createContext, useContext, useState, useCallback } from 'react';
import en from '../data/en.json';
import kn from '../data/kn.json';

const resources = { en, kn };

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key
});

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  const t = useCallback(
    (key) => {
      const res = resources[language] || resources.en;
      return res[key] ?? resources.en[key] ?? key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export default LanguageProvider;
