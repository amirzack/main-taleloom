import { Tabs } from "expo-router";
import AntDesign from "react-native-vector-icons/AntDesign";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { View, Text } from "react-native";

const TabsLayout = () => {
  return (
    <>
      <Tabs
        screenOptions={{
          tabBarShowLabel: false,
          tabBarActiveTintColor: "white",
          tabBarInactiveTintColor: "grey",
          tabBarStyle: {
            backgroundColor: "white",
            height: 85,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            headerShown: false,
            title: "Home",
            tabBarIcon: ({ color, focused }) => (
              <View className="flex-row items-center">
                <View
                  className={focused && "bg-sabz_kamrang p-2 rounded-md mr-3"}
                >
                  <AntDesign
                    name="home"
                    size={24}
                    color={color}
                    focused={focused}
                  />
                </View>
                {focused && <Text className="font-plight my-1">Home</Text>}
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="library"
          options={{
            headerShown: false,
            title: "Library",
            tabBarIcon: ({ color, focused }) => (
              <View className="flex-row items-center">
                <View
                  className={focused && "bg-sabz_kamrang p-2 rounded-md mr-3"}
                >
                  <MaterialIcons
                    name="my-library-books"
                    size={24}
                    color={color}
                    focused={focused}
                  />
                </View>
                {focused && <Text className="font-plight my-1">My Tale</Text>}
              </View>
            ),
          }}
        />
      </Tabs>
    </>
  );
};

export default TabsLayout;
