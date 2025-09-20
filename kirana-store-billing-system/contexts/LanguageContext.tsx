import React, { createContext, useState, useContext, useCallback, ReactNode, useEffect } from 'react';
import { translations } from '../lib/translations';
import { loadLanguage, saveLanguage } from '../lib/storage';

export type Language = 'en' | 'mr';
type TranslationKey = keyof typeof translations;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey, replacements?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(loadLanguage() || 'en');

  useEffect(() => {
    saveLanguage(language);
  }, [language]);

  const t = useCallback(
    (key: TranslationKey, replacements?: Record<string, string | number>): string => {
      const translationSet = translations[key];
      // Fallback to English if translation is missing for the current language, then to the key itself.
      let text = translationSet?.[language] || translationSet?.['en'] || key;

      if (replacements) {
        Object.keys(replacements).forEach((placeholder) => {
          text = text.replace(new RegExp(`\\{${placeholder}\\}`, 'g'), String(replacements[placeholder]));
        });
      }
      
      return text;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
      {/* FIX: Corrected typo in closing tag from Language-Context to LanguageContext. */}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
