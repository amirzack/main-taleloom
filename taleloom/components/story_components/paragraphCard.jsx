import { StyleSheet, Text, View } from "react-native";
import React from "react";

const ParagraphCard = ({ item, index, showTranslate, currentIndex }) => {
  return (
    <View className={showTranslate ? "bg-white p-2 mb-5 rounded-md" : ""}>
      <Text
        className={
          currentIndex === index
            ? "font-pregular text-lg bg-kerem_2 rounded-lg  pt-2 pb-2 px-2"
            : "font-pregular text-lg pt-5 pb-2"
        }
      >
        {item.sentence}
      </Text>
      {showTranslate ? <Text>{item.translate}</Text> : null}
    </View>
  );
};

export default ParagraphCard;

const styles = StyleSheet.create({});
