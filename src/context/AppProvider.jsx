import { useEffect } from "react";
import AppContext from "./appContext";
import useLocalStorage from "../hooks/useLocalStorage";
import content from "../data/content.json";

export default function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [lang, setLang] = useLocalStorage("lang", "tr");

  const t = content[lang];

  // Dark mode class ekleme
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const toggleLang = () => {
    setLang(lang === "tr" ? "en" : "tr");
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        lang,
        toggleTheme,
        toggleLang,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
