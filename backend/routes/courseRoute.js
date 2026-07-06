import express from "express";
import {
  createCourseCtrl,
  deleteCourseCtrl,
  getCoursesCtrl,
  getExploreCourseCtrl,
  getNewCourseCtrl,
  getSingleCourseCtrl,
  updateCourseCtrl,
  addToFavCtrl,
  deleteFromFavCtrl,
} from "../controllers/courseController.js";
import { isLogin } from "../middlewares/isLogin.js";
import { uploadCourseFile } from "../middlewares/uploadFile.js";

const courseRoutes = express.Router();

courseRoutes.post("/", createCourseCtrl); //is login and upload middleware is add here
courseRoutes.get("/", getCoursesCtrl);
courseRoutes.get("/new", getNewCourseCtrl);
courseRoutes.get("/filter/:level", getExploreCourseCtrl);
courseRoutes.get("/:id", getSingleCourseCtrl);
courseRoutes.post("/add-to-fav", addToFavCtrl);
courseRoutes.put("/remove-from-fav", deleteFromFavCtrl);
courseRoutes.put("/:id", isLogin, updateCourseCtrl);
courseRoutes.delete("/:id", isLogin, deleteCourseCtrl);

export default courseRoutes;
