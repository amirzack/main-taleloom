import React from "react";
import { View } from "react-native";
import LottieView from "lottie-react-native";

const Loader = () => {
  return (
    <View>
      <LottieView
        source={require("../assets/loader.json")}
        autoPlay
        loop
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          backgroundColor: "white",
          zIndex: 10,
        }}
      />
    </View>
  );
};

export default Loader;
