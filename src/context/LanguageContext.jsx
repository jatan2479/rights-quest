import React, { createContext, useContext, useState, useEffect } from 'react';
import { TRANSLATIONS } from '../data/translations';

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: TRANSLATIONS.en,
  languages: [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'hi', label: 'हिंदी', short: 'हिं' },
    { code: 'mr', label: 'मराठी', short: 'मरा' },
  ]
});

export const AVAILABLE_LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिंदी', short: 'हिं' },
  { code: 'mr', label: 'मराठी', short: 'मरा' },
];

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('rights_quest_language');
      if (saved && (saved === 'en' || saved === 'hi' || saved === 'mr')) {
        return saved;
      }
    } catch {
      // LocalStorage unavailable in sandbox
    }
    return 'en';
  });

  const setLanguage = (lang) => {
    if (lang === 'en' || lang === 'hi' || lang === 'mr') {
      setLanguageState(lang);
      try {
        localStorage.setItem('rights_quest_language', lang);
      } catch {
        // Ignore
      }
    }
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => {
      let next = 'en';
      if (prev === 'en') next = 'hi';
      else if (prev === 'hi') next = 'mr';
      else next = 'en';

      try {
        localStorage.setItem('rights_quest_language', next);
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        languages: AVAILABLE_LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: 'en',
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: TRANSLATIONS.en,
      languages: AVAILABLE_LANGUAGES,
    };
  }
  return context;
}
