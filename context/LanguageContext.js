import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import en from "../data/en.json";
import kn from "../data/kn.json";
import te from "../data/te.json";

const resources = { en, kn, te };

const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    async function loadLang() {
      try {
        const saved = await AsyncStorage.getItem("userLanguage");
        if (saved && resources[saved]) {
          setLanguage(saved);
        }
      } catch (e) {
        // ignore
      }
    }
    loadLang();
  }, []);

  const t = useCallback(
    (key) => {
      const res = resources[language] || resources.en;
      return res[key] ?? resources.en[key] ?? key;
    },
    [language],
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
