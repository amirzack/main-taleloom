import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import Entypo from "react-native-vector-icons/Entypo";
import { SafeAreaView } from "react-native-safe-area-context";
import WordCard from "../../components/story_components/wordCard";
import useCourseStore from "../../store/courseStore";
import { useSingleCourse } from "../../hooks/useCourses";
import Loader from "../../components/loaderComponent";

const WordList = () => {
  const { currentCourseId } = useCourseStore();
  const { data: courseResponse, isLoading } = useSingleCourse(currentCourseId);
  const wordsArray = courseResponse?.data?.wordsArray;

  if (isLoading) return <Loader />;

  return (
    <SafeAreaView>
      <View className="flex-row justify-start items-center m-5">
        <Entypo name="list" size={25} color={"#CCD5AE"} />
        <Text className="font-psemibold text-lg ml-3">Words list</Text>
      </View>
      <FlatList
        className="mt-3"
        data={wordsArray}
        renderItem={({ item }) => <WordCard data={item} />}
        keyExtractor={(item) => item.id}
        style={{ marginBottom: 80 }}
      />
    </SafeAreaView>
  );
};

export default WordList;

const styles = StyleSheet.create({});
