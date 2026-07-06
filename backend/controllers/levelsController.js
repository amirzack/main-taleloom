import asyncHandler from "express-async-handler";
import Levels from "../model/Levels.js";

//create new level
//POST /api/v1/levels
//admin private
export const createLevelsCtrl = asyncHandler(async (req, res) => {
  const { level, slug } = req.body;
  const levelFound = await Levels.findOne({ level });
  if (levelFound) {
    throw new Error("levels is exists");
  }
  const newLevel = await Levels.create({
    level,
    slug,
    user: req.userAuthId,
  });
  res.json({
    status: "success",
    message: "levels created",
    newLevel,
  });
});

//fetch all level
//get /api/v1/levels
//public
export const getAllLevelsCtrl = asyncHandler(async (req, res) => {
  const allLevels = await Levels.find();
  res.json({
    status: "success",
    message: "all levels served",
    allLevels,
  });
});

//update level
//post /api/v1/levels
//private admin
export const updateLevelsCtrl = asyncHandler(async (req, res) => {
  const { level } = req.body;
  const levelFound = await Levels.findByIdAndUpdate(
    req.params.id,
    {
      level,
    },
    { new: true }
  );
  res.json({
    status: "success",
    message: "level updated",
    levelFound,
  });
});

//delete level
//post /api/v1/levels
//private admin
export const deleteLevelsCtrl = asyncHandler(async (req, res) => {
  await Levels.findByIdAndDelete(req.params.id);
  res.json({
    status: "success",
    message: "level deleted",
  });
});
