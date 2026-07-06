import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import BackBtn from "../../components/backbtn";
import AsManager from "../../utils/helpers/asyncStorageHelper";
import { router } from "expo-router";
import useAuthStore from "../../store/authStore";
import { useUserProfile } from "../../hooks/useUser";

const Profile = () => {
  const { userData, logout } = useAuthStore();
  const userId = userData?.profile?.userId;
  const { data: profileData } = useUserProfile(userId);
  const user = profileData?.user;

  const logoutFunc = async () => {
    await AsManager.removeItem("ut");
    logout();
    router.replace("/login");
  };

  return (
    <SafeAreaView className="mx-5 my-5 flex-1">
      <BackBtn
        pStyle={
          "my-5 border-[1px] justify-center items-center border-black h-9 w-9 rounded-md"
        }
        color={"#000000"}
      />
      <Text className="font-pbold text-xl">My Profile</Text>
      <View className="bg-kerem_2 rounded-lg p-3 mt-5 h-24 justify-between flex-row items-center">
        <Text className="font-pregular text-lg">{user?.name}</Text>
        <Text className="font-pregular text-lg">
          Favorite Tale : {user?.favList?.length}
        </Text>
      </View>
      <View className="mx-5 my-5">
        {user?.sub ? (
          <Text>Pro Account</Text>
        ) : (
          <>
            <Text className="font-pregular text-lg">Free Account</Text>
            <TouchableOpacity>
              <Text className="font-pregular text-lg text-red-500">
                Subscribe now
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
      <View className="justify-between items-center mt-20">
        <TouchableOpacity
          onPress={logoutFunc}
          className="bg-sabz_kamrang rounded-2xl h-9 w-5/12 justify-center items-center mt-5"
        >
          <Text className="font-pregular">LogOut</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => AsManager.removeItem("language")}
          className="bg-sabz_kamrang rounded-2xl h-9 w-5/12 justify-center items-center mt-5"
        >
          <Text className="font-pregular">Clear Lang Storage</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Profile;
