import AsyncStorage from "@react-native-async-storage/async-storage";

const AsManager = {
  getItem: async (key) => {
    try {
      const userData = await AsyncStorage.getItem(key);
      return userData;
    } catch (error) {
      console.log("Error getting item from AsyncStorage", error);
      return null;
    }
  },

  setItem: async (key, value) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.log("Error setting item in AsyncStorage", error);
    }
  },

  removeItem: async (key) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.log(
        "Error occured when try removing item from Async storage",
        error
      );
    }
  },
};

export default AsManager;
