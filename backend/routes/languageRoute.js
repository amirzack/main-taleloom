import express from "express";
import { isAdmin, isLogin } from "../middlewares/isLogin.js";
import {
  createLanguagesCtrl,
  getAllLanguagesCtrl,
  deleteLanguagesCtrl,
} from "../controllers/languageController.js";

const levelRoutes = express.Router();

levelRoutes.post("/", isLogin, isAdmin, createLanguagesCtrl);
levelRoutes.post("/:id", isLogin, isAdmin, deleteLanguagesCtrl);
levelRoutes.get("/", getAllLanguagesCtrl);

export default levelRoutes;
