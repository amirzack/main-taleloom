import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import AntDesign from "react-native-vector-icons/AntDesign";
import PlayAudio from "../../utils/word_player/audioPlayer";

const WordCard = ({ data }) => {
  const { word, word_type, plural, translate, audio } = data;
  return (
    <View className="flex-culomn m-5 bg-ghahvei rounded-xl p-3">
      <View className="flex-row justify-between items-center">
        <Text className="text-sefid font-pbold text-xl mb-1">{word}</Text>
        <Pressable onPress={() => PlayAudio(audio)}>
          <AntDesign name="play" size={30} color={"white"} />
        </Pressable>
      </View>
      <Text className="text-sefid font-plight text-lg mb-1">
        Type : {word_type}
      </Text>
      <Text className="text-sefid font-pmedium text-lg mb-1">
        Plural Form : {plural}
      </Text>
      <Text className="text-sefid font-pmedium text-lg mb-1">{translate}</Text>
    </View>
  );
};

export default WordCard;

const styles = StyleSheet.create({});
