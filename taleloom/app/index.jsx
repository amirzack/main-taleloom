import React, { memo, useEffect } from "react";
import { Redirect } from "expo-router";
import AsManager from "../utils/helpers/asyncStorageHelper";
import useAuthStore from "../store/authStore";
import apiClient from "../utils/apiClient";
import Loader from "../components/loaderComponent";

function App() {
  const { loggedIn, busy, setLoggedIn, setUserData, setBusy } = useAuthStore();

  useEffect(() => {
    const checkAuth = async () => {
      setBusy(true);
      try {
        const stored = await AsManager.getItem("ut");
        const userData = stored ? JSON.parse(stored) : null;

        if (!userData?.token) {
          setLoggedIn(false);
          return;
        }

        const { data } = await apiClient.get("/user/auth/is-auth", {
          headers: { authorization: `Bearer ${userData.token}` },
        });

        const isSuccess = data?.profile?.status === "success";
        setLoggedIn(isSuccess);
        if (isSuccess) {
          setUserData(data);
        }
      } catch (error) {
        console.log("Auth Error:", error.message);
        setLoggedIn(false);
      } finally {
        setBusy(false);
      }
    };

    checkAuth();
  }, []);

  if (busy) return <Loader />;

  return loggedIn ? <Redirect href="/home" /> : <Redirect href="/login" />;
}

export default memo(App);
