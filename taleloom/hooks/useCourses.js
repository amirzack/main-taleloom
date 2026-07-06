import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "../utils/apiClient";

export const useNewCourses = () => {
  return useQuery({
    queryKey: ["courses", "new"],
    queryFn: async () => {
      const { data } = await apiClient.get("/course/new");
      return data;
    },
  });
};

export const useSingleCourse = (courseId) => {
  return useQuery({
    queryKey: ["courses", "single", courseId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/course/${courseId}`);
      return data;
    },
    enabled: !!courseId,
  });
};

export const useFilteredCourses = (level) => {
  return useQuery({
    queryKey: ["courses", "filtered", level],
    queryFn: async () => {
      const { data } = await apiClient.get(`/course/filter/${level}`);
      return data;
    },
    enabled: !!level,
  });
};

export const useAddToFav = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ userId, courseId }) => {
      const { data } = await apiClient.post("/course/add-to-fav", {
        userId,
        courseId,
      });
      return data;
    },
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: ["user", "profile", userId] });
    },
  });
};

export const useRemoveFromFav = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ userId, courseId }) => {
      const { data } = await apiClient.put(
        "/course/remove-from-fav",
        { userId, courseId },
        { headers: { "Content-Type": "application/json" } }
      );
      return data;
    },
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: ["user", "profile", userId] });
    },
  });
};
