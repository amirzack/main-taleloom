import { create } from "zustand";

const useAuthStore = create((set) => ({
  loggedIn: false,
  userData: {},
  busy: false,
  setLoggedIn: (loggedIn) => set({ loggedIn }),
  setUserData: (userData) => set({ userData }),
  setBusy: (busy) => set({ busy }),
  logout: () => set({ loggedIn: false, userData: {} }),
}));

export default useAuthStore;
