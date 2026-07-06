import { create } from "zustand";

const useCourseStore = create((set) => ({
  currentCourseId: null,
  setCurrentCourseId: (id) => set({ currentCourseId: id }),
}));

export default useCourseStore;
