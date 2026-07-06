import { Tabs } from "expo-router";
import AntDesign from "react-native-vector-icons/AntDesign";
import Entypo from "react-native-vector-icons/Entypo";
import { View, Text } from "react-native";

const SingleCourseTabLayout = () => {
  return (
    <>
      <Tabs
        screenOptions={{
          tabBarShowLabel: false,
          tabBarActiveTintColor: "black",
          tabBarInactiveTintColor: "grey",
          tabBarStyle: {
            backgroundColor: "#E9EDC9",
            height: 85,
          },
        }}
      >
        <Tabs.Screen
          name="[courseId]"
          options={{
            headerShown: false,
            title: "Tale",
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center">
                <View className={focused && "bg-kerem p-2 rounded-md"}>
                  <Entypo
                    name="text"
                    size={24}
                    color={color}
                    focused={focused}
                  />
                </View>
                <Text className="font-plight my-1 text-gray-800">Tale</Text>
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="grammerTips"
          options={{
            headerShown: false,
            title: "Grammer tips",
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center">
                <View className={focused && "bg-kerem p-2 rounded-md"}>
                  <AntDesign
                    name="bulb1"
                    size={24}
                    color={color}
                    focused={focused}
                  />
                </View>
                <Text className="font-plight my-1 text-gray-800">Tips</Text>
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="wordList"
          options={{
            headerShown: false,
            title: "Words",
            tabBarIcon: ({ color, focused }) => (
              <View className="items-center">
                <View className={focused && "bg-kerem p-2 rounded-md"}>
                  <Entypo
                    name="list"
                    size={24}
                    color={color}
                    focused={focused}
                  />
                </View>
                <Text className="font-plight my-1 text-gray-800">Words</Text>
              </View>
            ),
          }}
        />
      </Tabs>
    </>
  );
};

export default SingleCourseTabLayout;
