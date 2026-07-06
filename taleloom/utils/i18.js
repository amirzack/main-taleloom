import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslation from "../assets/locals/en.json";
import faTranslation from "../assets/locals/fa.json";
import AsManager from "./helpers/asyncStorageHelper";
import * as Localization from "expo-localization";

const initI18n = async () => {
  let savedLang = await AsManager.getItem("language");

  i18n.use(initReactI18next).init({
    compatibilityJSON: "v3",
    resources: {
      en: { translation: enTranslation },
      fa: { translation: faTranslation },
    },
    lng: savedLang,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });
};
initI18n();

export default i18n;
