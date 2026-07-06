import useLangStore from "../../store/langStore";

export const ucStyle = () => {
  const { ul } = useLangStore();

  return {
    myDirFlex: ul === "en" ? "flex-row" : "flex-row-reverse",
    myFontText: ul === "en" ? "font-pbold" : "font-dirooz",
  };
};
