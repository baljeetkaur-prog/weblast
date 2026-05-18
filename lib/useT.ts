import { useLanguage } from "@/app/context/LanguageContext";
import { translations } from "./translations";

export function useT() {
  const { lang } = useLanguage();
  return translations[lang];
}