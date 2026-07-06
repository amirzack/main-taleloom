import asyncHandler from "express-async-handler";

import Course from "../model/Course.js";
import Grammer from "../model/Grammer.js";

//create new grammer
//POST /api/v1/grammer
//admin private
export const createGrammerCtrl = asyncHandler(async (req, res) => {
  const { courseId, title, example, description } = req.body;
  const courseFound = await Course.findOne({ _id: courseId });
  
  if (!courseFound) {
    throw new Error("Course doesnt exist");
  }

  const newGrammer = await Grammer.create({
    title,
    example,
    description,
  });

  
  courseFound.grammer.push(newGrammer._id);
  await courseFound.save();

  res.json({
    status: "success",
    message: "grammer created",
    newGrammer,
  });
});
