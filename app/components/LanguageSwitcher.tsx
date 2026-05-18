"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import "./Navbar.css"; 

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 text-xs">
<button
  onClick={() => setLang("en")}
  className={`topbar-lang-button ${lang === "en" ? "active" : ""}`}
>
  EN
</button>

<button
  onClick={() => setLang("mi")}
  className={`topbar-lang-button ${lang === "mi" ? "active" : ""}`}
>
  MI
</button>
    </div>
  );
}