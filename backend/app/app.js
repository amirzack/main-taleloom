import express from "express";

import dotenv from "dotenv";
import dbConnect from "../config/dbConnect.js";
import cors from "cors";
import { globalErrHandler, notFound } from "../middlewares/globalErrHandler.js";
import userRoutes from "../routes/usersRoute.js";
import courseRoutes from "../routes/courseRoute.js";
import levelRoutes from "../routes/levelsRoute.js";
import languageRoute from "../routes/languageRoute.js";
import wordRoute from "../routes/wordRoute.js";
import grammerRoute from "../routes/grammerRoute.js";

dotenv.config();

dbConnect();
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

//routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/level", levelRoutes);
app.use("/api/v1/language", languageRoute);
app.use("/api/v1/word", wordRoute);
app.use("/api/v1/grammer", grammerRoute);

//err middleware
app.use(notFound);
app.use(globalErrHandler);
export default app;
