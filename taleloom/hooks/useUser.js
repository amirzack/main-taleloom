import { useQuery } from "@tanstack/react-query";
import apiClient from "../utils/apiClient";

export const useUserProfile = (userId) => {
  return useQuery({
    queryKey: ["user", "profile", userId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/user/profile/${userId}`);
      return data;
    },
    enabled: !!userId,
  });
};

export const useUserCourses = (userId) => {
  return useQuery({
    queryKey: ["user", "courses", userId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/user/course/${userId}`);
      return data;
    },
    enabled: !!userId,
  });
};
