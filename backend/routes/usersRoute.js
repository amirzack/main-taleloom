import express from "express";
import {
  getUserCourseCtrl,
  getUserCtrl,
  loginAdminCtrl,
  loginUserCtrl,
  registerUserCtrl,
} from "../controllers/userController.js";
import { isLogin } from "../middlewares/isLogin.js";
import { mustAuth } from "../middlewares/auth.js";

const userRoutes = express.Router();

userRoutes.post("/register", registerUserCtrl);
userRoutes.post("/login", loginUserCtrl);
userRoutes.post("/login/admin", loginAdminCtrl);
// userRoutes.post("/register/admin", registerAdminCtrl);
userRoutes.get("/profile/:userId", getUserCtrl);
userRoutes.get("/course/:userId", getUserCourseCtrl);

userRoutes.get("/auth/is-auth", mustAuth, (req, res) => {
  res.json({
    profile: req.user,
  });
});

export default userRoutes;
