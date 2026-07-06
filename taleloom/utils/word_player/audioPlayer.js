import { Audio } from "expo-av";
import { uploadUrl } from "../baseUrl";

const PlayAudio = async (audio) => {
  const soundObject = new Audio.Sound();
  try {
    if (!soundObject.isLoaded) {
      await soundObject.loadAsync({ uri: `${uploadUrl}/file/${audio}` });
    }
    await soundObject.playAsync();
  } catch (error) {
    console.log("Error playing sound", error);
  }
};

export default PlayAudio;

