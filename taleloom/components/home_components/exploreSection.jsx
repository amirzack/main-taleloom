import { FlatList, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import TaleCard from "../TaleCard";
import { useFilteredCourses } from "../../hooks/useCourses";

const LEVELS = [
  { level: "A1", slug: "a1" },
  { level: "A2", slug: "a2" },
  { level: "B1", slug: "b1" },
  { level: "B2", slug: "b2" },
  { level: "C1", slug: "c1" },
  { level: "C2", slug: "c2" },
];

const ExploreSection = () => {
  const [slug, setSlug] = useState("a1");
  const { data: filterData } = useFilteredCourses(slug);
  const data = filterData?.data;

  return (
    <View className="mx-5">
      <Text className="font-pbold text-xl">Tale by Level</Text>
      <View className="mt-3">
        <FlatList
          data={LEVELS}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSlug(item.slug)}
              key={item.slug}
              className={`${
                item.slug === slug ? "bg-sabz_kamrang" : "bg-kerem_2"
              } mx-3 rounded-full h-12 w-12 flex-row items-center justify-center`}
            >
              <Text className="font-pmedium text-slate-800">{item.level}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.slug}
          showsHorizontalScrollIndicator={false}
          horizontal={true}
        />
      </View>
      <View className="my-5">
        {data && data.length > 0 && data[0]?.course?.length > 0 ? (
          <FlatList
            data={data[0].course}
            renderItem={({ item }) => <TaleCard dir={"vertical"} data={item} />}
            keyExtractor={(item) => item._id}
            ItemSeparatorComponent={() => <View className="m-2" />}
          />
        ) : (
          <View>
            <Text>No Course with this level</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default ExploreSection;
