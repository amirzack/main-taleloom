import { create } from "zustand";

const useLangStore = create((set) => ({
  ul: null,
  setLang: (ul) => set({ ul }),
}));

export default useLangStore;
