import {
  ImageBackground,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import { uploadUrl } from "../utils/baseUrl";
import { router } from "expo-router";
import AntDesign from "react-native-vector-icons/AntDesign";
import useAuthStore from "../store/authStore";
import { useUserProfile } from "../hooks/useUser";

const TaleCard = ({ data, dir }) => {
  const { id, title, image, level, premium } = data;
  const { userData } = useAuthStore();
  const userId = userData?.profile?.userId;
  const { data: profileData } = useUserProfile(userId);
  const profile = profileData;
  const [modalVisible, setModalVisible] = useState(false);

  const img = { uri: `${uploadUrl}/${id}/${image}` };

  const handlePress = () => {
    if (profile?.user?.sub === false && premium === true) {
      setModalVisible(true);
    } else {
      router.push({
        pathname: "/(single_course)/[courseId]",
        params: { courseId: id },
      });
    }
  };

  const pushHandle = () => {
    router.push("/profile");
    setModalVisible(false);
  };

  return (
    <>
      <Pressable
        onPress={handlePress}
        className={dir === "vertical" ? "h-80 w-96" : "h-72 w-80"}
      >
        <ImageBackground
          source={img}
          className="h-auto flex-1 justify-end rounded-xl overflow-hidden shadow-lg shadow-black-300"
        >
          <View
            className={`flex-row justify-between items-center ${
              dir === "vertical" ? "bottom-48 mx-5" : "bottom-40 mx-5"
            }`}
          >
            <Text className="text-black capitalize font-psemibold text-xl bg-white px-3 py-2 rounded-full opacity-75">
              {level}
            </Text>
            {profile?.user?.sub ? null : (
              <>
                {premium ? (
                  <View className="bg-white px-3 py-3 rounded-full opacity-75">
                    <AntDesign name="lock" size={20} />
                  </View>
                ) : null}
              </>
            )}
          </View>
          <View className="bg-white p-5 opacity-75">
            <Text className="font-pbold text-md">{title}</Text>
          </View>
        </ImageBackground>
      </Pressable>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(!modalVisible)}
      >
        <View className="flex-1 justify-center items-center bg-kerem">
          <View className="justify-center items-center">
            <Text>You have a free account</Text>
            <Text>
              for access to premium Section upgrade your account to Pro.
            </Text>
            <Pressable
              className="bg-slate-900 w-auto h-10 justify-center items-center rounded-lg my-3"
              onPress={pushHandle}
            >
              <Text className="text-white font-plight">
                Purchase Pro Account
              </Text>
            </Pressable>
            <Pressable
              className="bg-slate-900 w-20 h-10 justify-center items-center rounded-lg my-3"
              onPress={() => setModalVisible(!modalVisible)}
            >
              <Text className="text-white font-plight">Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default TaleCard;
