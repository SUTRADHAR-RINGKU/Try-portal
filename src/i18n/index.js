import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import enNavbar from "./locales/en/navbar.json";
import bnNavbar from "./locales/bn/navbar.json";
import enBanner from "./locales/en/banner.json";
import bnBanner from "./locales/bn/banner.json";
import enFooter from "./locales/en/footer.json";
import bnFooter from "./locales/bn/footer.json";
import enCategories from "./locales/en/categories.json";
import bnCategories from "./locales/bn/categories.json"; // ✅ fixed here
import enDownload from "./locales/en/download.json"
import bnDownload from "./locales/bn/download.json"

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    resources: {
      en: {
        navbar: enNavbar,
        banner: enBanner,
        footer: enFooter,
        categories: enCategories,
        download: enDownload,
      },
      bn: {
        navbar: bnNavbar,
        banner: bnBanner,
        footer: bnFooter,
        categories: bnCategories,
        download: bnDownload,
      },
    },
  });

export default i18n;
