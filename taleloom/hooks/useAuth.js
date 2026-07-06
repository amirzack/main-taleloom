import { useMutation } from "@tanstack/react-query";
import apiClient from "../utils/apiClient";
import AsManager from "../utils/helpers/asyncStorageHelper";
import useAuthStore from "../store/authStore";

export const useLogin = () => {
  const { setLoggedIn, setUserData } = useAuthStore();

  return useMutation({
    mutationFn: async ({ email, password }) => {
      console.log("[useLogin] sending request...");
      const { data } = await apiClient.post("/user/login", { email, password });
      console.log("[useLogin] response:", data);
      return data;
    },
    onSuccess: async (data) => {
      if (data?.status === "success") {
        await AsManager.setItem("ut", JSON.stringify(data));
        setUserData(data);
        setLoggedIn(true);
      }
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: async ({ email, password, name }) => {
      const { data } = await apiClient.post("/user/register", {
        email,
        password,
        name,
      });
      return data;
    },
  });
};
