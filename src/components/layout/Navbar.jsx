import { useContext } from "react";
import AppContext from "../../context/appContext";

export default function Navbar() {
  const { toggleTheme, toggleLang, theme, lang } = useContext(AppContext);

  return (
    <header className="w-full">
      <div className="max-w-6xl mx-auto px-6 pt-6">

        {/* ÜST SATIR */}
        <div className="flex justify-end items-center gap-6 text-sm">

          {/* DARK MODE SWITCH */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`relative w-12 h-6 rounded-full transition ${
                theme === "dark"
                  ? "bg-[#4338CA]"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  theme === "dark" ? "translate-x-6" : ""
                }`}
              />
            </button>
            <span className="uppercase tracking-wide text-xs text-gray-600 dark:text-gray-300">
              Dark Mode
            </span>
          </div>

          {/* DİL SEÇİMİ */}
          <button
              onClick={toggleLang}
              className="text-xs tracking-wide"
            >
              {lang === "tr" ? (
                <>
                  <span className="text-[#4338CA] font-semibold">İNGİLİZCE</span>
                  <span className="text-gray-600 dark:text-gray-300">’ye geç</span>
                </>
              ) : (
                <>
                  <span className="text-[#4338CA] font-semibold">TÜRKÇE</span>
                  <span className="text-gray-600 dark:text-gray-300">’ye geç</span>
                </>
              )}
            </button>

        </div>

        {/* ALT SATIR (NAV LINKS) */}
        <div className="flex justify-end items-center gap-8 mt-4 text-sm">
          <a href="#skills" className="hover:text-[#4338CA] transition">
            Skills
          </a>
          <a href="#projects" className="hover:text-[#4338CA] transition">
            Projects
          </a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-lg border border-[#4338CA] text-[#4338CA] hover:bg-[#4338CA] hover:text-white transition"
          >
            Hire me
          </a>
        </div>
      </div>
    </header>
  );
}
