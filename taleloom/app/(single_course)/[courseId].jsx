import {
  FlatList,
  ImageBackground,
  Pressable,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { uploadUrl } from "../../utils/baseUrl";
import BackBtn from "../../components/backbtn";
import AntDesign from "react-native-vector-icons/AntDesign";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { Audio } from "expo-av";
import ParagraphCard from "../../components/story_components/paragraphCard";
import Loader from "../../components/loaderComponent";
import useAuthStore from "../../store/authStore";
import useCourseStore from "../../store/courseStore";
import { useSingleCourse, useAddToFav, useRemoveFromFav } from "../../hooks/useCourses";
import { useUserProfile } from "../../hooks/useUser";

const TaleScreen = () => {
  const { courseId } = useLocalSearchParams();
  const { userData } = useAuthStore();
  const { setCurrentCourseId } = useCourseStore();
  const userId = userData?.profile?.userId;

  const { data: courseResponse, isLoading } = useSingleCourse(courseId);
  const { data: profileData } = useUserProfile(userId);
  const { mutate: addToFav } = useAddToFav();
  const { mutate: removeFromFav } = useRemoveFromFav();

  const data = courseResponse?.data;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranslate, setShowTranslate] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [audios, setAudios] = useState([]);
  const soundRef = useRef(new Audio.Sound());
  const flatListRef = useRef(null);

  useEffect(() => {
    setCurrentCourseId(courseId);
    return () => setCurrentCourseId(null);
  }, [courseId]);

  useEffect(() => {
    if (data?.story) {
      setAudios(data.story.map((item) => item.audio));
    }
  }, [data]);

  useEffect(() => {
    if (profileData?.user?.favList?.includes(courseId)) {
      setIsFav(true);
    } else {
      setIsFav(false);
    }
  }, [profileData, courseId]);

  useEffect(() => {
    return () => {
      if (soundRef.current) soundRef.current.unloadAsync();
    };
  }, []);

  const loadAudio = async (index) => {
    try {
      if (soundRef.current) await soundRef.current.unloadAsync();
      await soundRef.current.loadAsync({
        uri: `${uploadUrl}/${data?._id}/${audios[index]}`,
      });
      await setupAudioMode();
    } catch (error) {
      console.error("Error loading audio:", error);
    }
  };

  const setupAudioMode = async () => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        interruptionModeIOS: 1,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        interruptionModeAndroid: 1,
        playThroughEarpieceAndroid: false,
        androidShouldPauseDuringPrefetch: true,
        androidAudioBufferMode: "playback",
      });
    } catch (error) {
      console.error("Error setting audio mode:", error);
    }
  };

  const playAudio = async () => {
    try {
      if (!isPlaying) {
        await loadAudio(currentIndex);
        await soundRef.current.playAsync();
        setIsPlaying(true);
      } else {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("Error playing/pausing audio:", error);
    }
  };

  const playNextAudio = async () => {
    try {
      const nextIndex = currentIndex + 1;
      if (nextIndex < audios.length) {
        setCurrentIndex(nextIndex);
        await loadAudio(nextIndex);
        await soundRef.current.playAsync();
        setIsPlaying(true);
      } else {
        await stopAudio();
      }
    } catch (error) {
      console.error("Error playing next audio:", error);
    }
  };

  const stopAudio = async () => {
    try {
      await soundRef.current.stopAsync();
      await soundRef.current.unloadAsync();
      setCurrentIndex(0);
      setIsPlaying(false);
    } catch (error) {
      console.error("Error stopping audio:", error);
    }
  };

  const pauseAudio = async () => {
    if (soundRef.current) {
      await soundRef.current.pauseAsync();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.setOnPlaybackStatusUpdate(async (status) => {
        if (status.didJustFinish) await playNextAudio();
      });
    }
  }, [currentIndex, audios]);

  const toggleTranslateSection = () => setShowTranslate(!showTranslate);

  const handleFavToggle = () => {
    if (isFav) {
      removeFromFav(
        { courseId, userId },
        {
          onSuccess: (res) => {
            if (res?.status === "success") {
              setIsFav(false);
              ToastAndroid.showWithGravity(
                "Remove from Favourites",
                ToastAndroid.SHORT,
                ToastAndroid.CENTER
              );
            }
          },
        }
      );
    } else {
      addToFav(
        { courseId, userId },
        {
          onSuccess: (res) => {
            if (res?.status === "success") {
              setIsFav(true);
              ToastAndroid.showWithGravity(
                "Added to Favourites",
                ToastAndroid.SHORT,
                ToastAndroid.CENTER
              );
            }
          },
        }
      );
    }
  };

  useEffect(() => {
    if (flatListRef.current && data?.story?.[currentIndex]) {
      flatListRef.current.scrollToItem({
        item: data.story[currentIndex],
        animated: true,
      });
    }
  }, [currentIndex, data]);

  const img = useMemo(
    () => ({ uri: `${uploadUrl}/${data?._id}/${data?.image}` }),
    [data?._id, data?.image]
  );

  return (
    <SafeAreaView className="flex-1">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <ImageBackground
            source={img}
            className="h-52 w-full flex-row justify-between"
          >
            <BackBtn
              pStyle={
                "my-5 mx-5 border-[1px] justify-center items-center border-white h-9 w-9 rounded-md"
              }
              color={"#ffff"}
            />
            <TouchableOpacity onPress={handleFavToggle} className="mx-5 my-5">
              <AntDesign
                name="heart"
                size={25}
                style={{
                  color: isFav ? "#e40000" : "#ffff",
                  marginTop: "5px",
                  marginRight: "5px",
                }}
              />
            </TouchableOpacity>
          </ImageBackground>
          <View className="mt-5 mx-5">
            <Text className="font-pmedium text-2xl">{data?.title}</Text>
            <View className="flex-row">
              <Pressable className="bg-kerem w-10 h-10 justify-center items-center rounded-lg my-3 mr-5">
                <Text className="font-pregular capitalize">{data?.level}</Text>
              </Pressable>
              <Pressable
                onPress={toggleTranslateSection}
                className="bg-kerem w-10 h-10 justify-center items-center rounded-lg my-3"
              >
                <MaterialIcons name="translate" size={15} />
              </Pressable>
            </View>
          </View>
          <View className="flex-1">
            <FlatList
              windowSize={1}
              maxToRenderPerBatch={2}
              ref={flatListRef}
              className="mx-3"
              data={data?.story}
              renderItem={({ item, index }) => (
                <ParagraphCard
                  currentIndex={currentIndex}
                  item={item}
                  index={index}
                  showTranslate={showTranslate}
                />
              )}
              keyExtractor={data?.story._id}
              showsVerticalScrollIndicator={false}
            />
          </View>
          <View className="flex-row mx-5 my-3 items-center bg-sefid rounded-lg justify-center z-10 fixed">
            <View className="mr-20">
              <TouchableOpacity
                onPress={() =>
                  isPlaying ? pauseAudio() : playAudio(currentIndex)
                }
              >
                <AntDesign
                  name={isPlaying ? "pause" : "play"}
                  size={40}
                  style={{ color: "#D4A373" }}
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={stopAudio}>
              <MaterialIcons
                name="stop"
                size={60}
                style={{ color: "#D4A373" }}
              />
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

export default TaleScreen;
