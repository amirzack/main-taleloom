import { StyleSheet, Text, View } from "react-native";
import React from "react";

const GrammerCard = ({ data }) => {
  const { title, example, description } = data;
  return (
    <View className="flex-col m-5 bg-white rounded-md p-5 shadow-md">
      <Text className="mb-3 font-pmedium text-md bg-kerem p-3 rounded-md">
        {title}
      </Text>
      <Text className="font-plight text-lg pb-3 ">{description}</Text>
      <Text className="font-pregular text-lg pb-3 bg-kerem_2 p-3">{example}</Text>
    </View>
  );
};

export default GrammerCard;

const styles = StyleSheet.create({});
