import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "react-native-vector-icons/AntDesign";
import GrammerCard from "../../components/story_components/grammerCard";
import useCourseStore from "../../store/courseStore";
import { useSingleCourse } from "../../hooks/useCourses";
import Loader from "../../components/loaderComponent";

const GrammerTips = () => {
  const { currentCourseId } = useCourseStore();
  const { data: courseResponse, isLoading } = useSingleCourse(currentCourseId);
  const grammer = courseResponse?.data?.grammer;

  if (isLoading) return <Loader />;

  return (
    <SafeAreaView>
      <View className="flex-row justify-start items-center m-5">
        <AntDesign name="bulb1" size={25} color={"#CCD5AE"} />
        <Text className="font-psemibold text-lg ml-3">Grammer Tips</Text>
      </View>
      <FlatList
        className="mt-3"
        data={grammer}
        renderItem={({ item }) => <GrammerCard data={item} />}
        keyExtractor={(item) => item._id}
        style={{ marginBottom: 80 }}
      />
    </SafeAreaView>
  );
};

export default GrammerTips;

const styles = StyleSheet.create({});
