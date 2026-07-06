import expressAsyncHandler from "express-async-handler";
import Word from "../model/Words.js";
import Course from "../model/Course.js";

//create new product
//POST /api/v1/word
//private admin
export const createWordCtrl = expressAsyncHandler(async (req, res) => {
  const { courseId, word, word_type, plural, translate, audio } = req.body;

  const courseFound = await Course.findOne({ _id: courseId });

  if (!courseFound) {
    throw new Error("Course not found");
  }
  //create word
  const newWord = await Word.create({
    word,
    word_type,
    plural,
    translate,
    audio,
  });

  courseFound.wordsArray.push(newWord._id);
  await courseFound.save();

  //send res
  res.status(201).json({
    status: "success",
    message: "course is created successfully",
    newWord,
  });
});
