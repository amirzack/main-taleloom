import express from "express";
import { isAdmin, isLogin } from "../middlewares/isLogin.js";
import {
  createLevelsCtrl,
  deleteLevelsCtrl,
  getAllLevelsCtrl,
  updateLevelsCtrl,
} from "../controllers/levelsController.js";

const levelRoutes = express.Router();

levelRoutes.post("/", createLevelsCtrl);
levelRoutes.post("/:id", isLogin, isAdmin, updateLevelsCtrl);
levelRoutes.post("/:id", isLogin, isAdmin, deleteLevelsCtrl);
levelRoutes.get("/", getAllLevelsCtrl);

export default levelRoutes;
