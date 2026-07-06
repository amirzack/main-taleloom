import {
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
import { useRegister } from "../../hooks/useAuth";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const { mutate: register, isPending } = useRegister();

  const registerBtn = () => {
    register(
      { email, name, password },
      {
        onSuccess: (data) => {
          if (data?.status === "success") {
            ToastAndroid.show(
              "Register Success Please Sign in",
              ToastAndroid.LONG
            );
            router.push("login");
          } else {
            ToastAndroid.show("Register Failure Wrong Input", ToastAndroid.LONG);
          }
        },
        onError: () => {
          ToastAndroid.show("Register Failure Wrong Input", ToastAndroid.LONG);
        },
      }
    );
  };

  return (
    <SafeAreaView className="h-full w-full bg-white">
      <View className="mx-10 my-10">
        <Text className="font-pextrabold text-2xl my-2">Let's Register</Text>
      </View>
      <View className="mx-8 ">
        <Text className="font-psemibold">Your Name</Text>
        <TextInput
          placeholder="User"
          value={name}
          onChangeText={setName}
          className="border border-gray-500 rounded-md w-full py-2 px-3"
        />
      </View>
      <View className="mx-8 my-10">
        <Text className="font-psemibold">Email</Text>
        <TextInput
          placeholder="test@ymail.com"
          value={email}
          onChangeText={setEmail}
          className="border border-gray-500 rounded-md w-full py-2 px-3"
        />
      </View>
      <View className="mx-8 ">
        <Text className="font-psemibold">Password</Text>
        <TextInput
          placeholder="******"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
          className="border border-gray-500 rounded-md w-full py-2 px-3"
        />
      </View>
      <View className="justify-center items-center flex mx-8 my-10">
        <TouchableOpacity
          onPress={registerBtn}
          disabled={isPending}
          className="bg-black w-full p-4 rounded-md"
        >
          <Text className="text-white font-pmedium text-center text-lg">
            {isPending ? "Loading..." : "Register"}
          </Text>
        </TouchableOpacity>
      </View>
      <View className="justify-center items-center flex mx-8">
        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text className="font-pmedium">Already have an account? Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Register;
