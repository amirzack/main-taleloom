import { StyleSheet, Text, View } from "react-native";
import React from "react";
import AntDesign from "react-native-vector-icons/AntDesign";
import { router } from "expo-router";

const BackBtn = ({ pStyle, color }) => {
  return (
    <View className={pStyle}>
      <AntDesign
        name="left"
        size={20}
        onPress={() => router.back()}
        style={{ color: `${color}` }}
      />
    </View>
  );
};

export default BackBtn;
