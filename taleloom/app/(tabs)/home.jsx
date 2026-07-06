import { RefreshControl, ScrollView } from "react-native";
import { useCallback, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "expo-router";
import { useQueryClient } from "@tanstack/react-query";
import NewSection from "../../components/home_components/newSection";
import ExploreSection from "../../components/home_components/exploreSection";
import TopBar from "../../components/home_components/topBar";
import Loader from "../../components/loaderComponent";
import useAuthStore from "../../store/authStore";
import { useUserProfile } from "../../hooks/useUser";

const Home = () => {
  const queryClient = useQueryClient();
  const { userData } = useAuthStore();
  const userId = userData?.profile?.userId;
  const [refreshing, setRefreshing] = useState(false);

  const { data: profile, isLoading, refetch: refetchProfile } = useUserProfile(userId);

  useFocusEffect(
    useCallback(() => {
      if (userId) refetchProfile();
    }, [userId, refetchProfile])
  );

  const onRefreshFunc = useCallback(async () => {
    setRefreshing(true);
    await queryClient.invalidateQueries({ queryKey: ["courses"] });
    await refetchProfile();
    setRefreshing(false);
  }, [queryClient, refetchProfile]);

  return (
    <SafeAreaView className="bg-sefid flex-1">
      {isLoading && !profile ? (
        <Loader />
      ) : (
        <>
          <TopBar profile={profile} />
          <ScrollView
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefreshFunc}
              />
            }
          >
            <NewSection />
            <ExploreSection />
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );
};

export default Home;
