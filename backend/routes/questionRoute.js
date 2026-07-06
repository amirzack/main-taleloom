import express from "express";
import { isLogin } from "../middlewares/isLogin.js";
import { createQuestionCtrl } from "../controllers/questionController.js";

const questionRoute = express.Router();

questionRoute.post("/:id", createQuestionCtrl);

export default questionRoute;
