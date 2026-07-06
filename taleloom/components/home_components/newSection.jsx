import { FlatList, Text, View } from "react-native";
import React from "react";
import TaleCard from "../TaleCard";
import { useNewCourses } from "../../hooks/useCourses";

const NewSection = () => {
  const { data, isLoading } = useNewCourses();
  const courses = data?.courses;

  if (isLoading) return null;

  return (
    <View className="mx-5 my-5">
      <Text className="text-xl font-pbold">New Tale</Text>
      <FlatList
        className="mt-3"
        data={courses}
        renderItem={({ item }) => <TaleCard data={item} />}
        keyExtractor={(item) => item.id}
        horizontal={true}
        ItemSeparatorComponent={() => <View className="m-2" />}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default NewSection;
