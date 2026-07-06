import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { router } from "expo-router";

const TopBar = ({ profile }) => {
  let alphaName = "U";
  if (profile?.user?.name) {
    alphaName = [...profile?.user?.name][0].toUpperCase();
  }

  return (
    <View className={`flex-row mx-5 mt-10 justify-between items-center`}>
      <Text className={`font-psemibold text-xl`}>Explore Tale World</Text>
      <TouchableOpacity
        onPress={() => router.push("profile")}
        className="bg-kerem_2 rounded-full h-12 w-12 flex-row items-center justify-center"
      >
        <Text className="text-lg font-pmedium">{alphaName}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TopBar;
