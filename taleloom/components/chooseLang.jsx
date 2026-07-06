import React, { useEffect } from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import AsManager from "../utils/helpers/asyncStorageHelper";
import { router } from "expo-router";
import useLangStore from "../store/langStore";

const ChooseLanguage = () => {
  const { setLang } = useLangStore();
  const { i18n } = useTranslation();

  useEffect(() => {
    const loadLang = async () => {
      const savedLang = await AsManager.getItem("language");
      if (savedLang) {
        i18n.changeLanguage(savedLang);
      }
    };
    loadLang();
  }, [i18n]);

  const changeLang = async (lang) => {
    await AsManager.setItem("language", lang);
    i18n.changeLanguage(lang);
    setLang(lang);
    router.replace("/home");
  };

  return (
    <View className="flex-1 items-center justify-center">
      <Text className="font-pregular text-lg my-2">
        Please select Native Language
      </Text>
      <Text className="font-dirooz text-lg my-2">
        لطفا زبان نیتیو خود را انتخاب کنید
      </Text>
      <View className="flex-row w-full justify-around my-5">
        <TouchableOpacity
          className="bg-kerem_2 rounded-lg p-5"
          onPress={() => changeLang("fa")}
        >
          <Text className="font-dirooz text-lg">فارسی</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="bg-kerem_2 rounded-lg p-5"
          onPress={() => changeLang("en")}
        >
          <Text className="font-pregular rounded-lg text-lg">English</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChooseLanguage;
