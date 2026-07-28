import { createContext, useContext, useState, useEffect } from "react";
import { trans } from "./trans";

const I18nContext = createContext();

export function I18nProvider({ children }) {
  var [lang, setLang] = useState("zh");

  useEffect(() => {
    var saved = localStorage.getItem("lang");
    if (saved) setLang(saved);
  }, []);

  var t = (key) => trans[lang][key] || key;

  var toggleLang = () => {
    var next = lang === "zh" ? "en" : "zh";
    setLang(next);
    localStorage.setItem("lang", next);
  };

  return (
    <I18nContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export var useI18n = () => useContext(I18nContext);
