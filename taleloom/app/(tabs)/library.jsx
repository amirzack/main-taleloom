import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useCallback } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "expo-router";
import TaleCard from "../../components/TaleCard";
import BackBtn from "../../components/backbtn";
import Loader from "../../components/loaderComponent";
import useAuthStore from "../../store/authStore";
import { useUserCourses } from "../../hooks/useUser";

const Library = () => {
  const { userData } = useAuthStore();
  const userId = userData?.profile?.userId;

  const { data: userCourses, isLoading, refetch } = useUserCourses(userId);

  useFocusEffect(
    useCallback(() => {
      if (userId) refetch();
    }, [userId, refetch])
  );

  return (
    <SafeAreaView className="mx-5">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <BackBtn
            pStyle={
              "my-5 border-[1px] justify-center items-center border-black h-9 w-9 rounded-md"
            }
            color={"#000000"}
          />
          <Text className="font-pbold text-xl">My Favorite Tale</Text>
          {userCourses?.list?.length > 0 ? (
            <FlatList
              className="mt-3"
              data={userCourses.list}
              renderItem={({ item }) => (
                <TaleCard dir={"vertical"} data={item} />
              )}
              keyExtractor={(item) => item.id}
              showsHorizontalScrollIndicator={false}
            />
          ) : (
            <View className="justify-center items-center mt-60">
              <Text className="font-pbold text-2xl text-gray-600">
                Favorite List is Empty
              </Text>
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
};

export default Library;

const styles = StyleSheet.create({});
