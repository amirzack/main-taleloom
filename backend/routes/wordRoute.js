import express from "express";
import { isAdmin, isLogin } from "../middlewares/isLogin.js";
import {
createWordCtrl
} from "../controllers/wordController.js";

const wordRoute = express.Router();

wordRoute.post("/",  createWordCtrl);


export default wordRoute;
