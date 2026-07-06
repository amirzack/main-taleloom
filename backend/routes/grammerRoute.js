import express from "express";
import { isAdmin, isLogin } from "../middlewares/isLogin.js";
import { createGrammerCtrl } from "../controllers/grammerController.js";

const grammerRoute = express.Router();

grammerRoute.post("/", createGrammerCtrl); //is login and is admin required

export default grammerRoute;
