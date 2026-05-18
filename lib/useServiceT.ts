import { useLanguage } from "@/app/context/LanguageContext";
import { marinePage } from "@/lib/servicePages/marine";
import { firePage } from "@/lib/servicePages/fire";
import { waterPage } from "@/lib/servicePages/water";
import { constructionPage } from "@/lib/servicePages/construction"; 
import { industrialPage } from "@/lib/servicePages/industrial"; 
import { automotivePage } from "@/lib/servicePages/automotive"; 
import { electricalPage } from "@/lib/servicePages/electrical"; 
import { foodPage } from "@/lib/servicePages/food"; 
import { printingPage } from "@/lib/servicePages/printing"; 

type ServicePageKey = "marine" | "fire" | "water" | "construction" | "industrial" | "automotive" | "electrical" | "food" | "printing";
type Lang = "en" | "mi";

type ServicePageType = {
  [key in Lang]: any;
};

export function useServiceT(page: ServicePageKey) {
  const { lang } = useLanguage();

  const pages: Record<ServicePageKey, ServicePageType> = {
    marine: marinePage,
    fire: firePage,
     water: waterPage,
     construction: constructionPage, 
     industrial : industrialPage, 
     automotive: automotivePage, 
     electrical : electricalPage, 
     food : foodPage, 
     printing : printingPage
  };

  return pages[page][lang];
}