import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useLogin } from "../../hooks/useAuth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate: login, isPending } = useLogin();

  const loginBtn = () => {
    console.log("login called");
    login(
      { email, password },
      {
        onSuccess: (data) => {
          if (data?.status === "success") {
            ToastAndroid.show("Login successful", ToastAndroid.SHORT);
            router.replace("/home");
          } else {
            ToastAndroid.show("Login failed", ToastAndroid.SHORT);
          }
        },
        onError: (error) => {
          console.log("[login onError]", error?.message, error?.code, error?.response?.status);
          ToastAndroid.show("Login error", ToastAndroid.SHORT);
        },
      },
    );
  };

  return (
    <SafeAreaView className="h-full w-full bg-white">
      <View className="mx-10 my-10">
        <Text className="font-pextrabold text-2xl my-2">Let's Sign you in</Text>
        <Text className="font-plight text-2xl my-1 text-gray-600">
          Welcome back
        </Text>
        <Text className="font-plight text-2xl my-1 text-gray-600">
          You've been missed!
        </Text>
      </View>
      <View className="mx-8 my-10">
        <View>
          <Text className="font-psemibold">Email</Text>
          <TextInput
            placeholder="test@ymail.com"
            value={email}
            onChangeText={setEmail}
            className="border border-gray-500 rounded-md w-full py-2 px-3"
          />
        </View>
        <View className="mt-5">
          <Text className="font-psemibold">Password</Text>
          <TextInput
            placeholder="******"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            className="border border-gray-500 rounded-md w-full py-2 px-3"
          />
        </View>
      </View>
      <View className="justify-center items-center flex">
        <Text className="font-pregular mb-5">Sign in with Gmail</Text>
        <Image
          source={require("../../assets/icon-gmail.png")}
          className="w-12 h-12"
        />
      </View>
      <View className="mx-20 my-20 justify-center items-center">
        <TouchableOpacity
          onPress={loginBtn}
          disabled={isPending}
          className="bg-black w-full p-4 rounded-md"
        >
          <Text className="text-white font-pmedium text-center text-lg">
            {isPending ? "Loading..." : "Login"}
          </Text>
        </TouchableOpacity>
        <View className="my-5">
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text className="font-pmedium">you havent account? Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({});
