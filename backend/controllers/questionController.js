import asyncHandler from "express-async-handler";
import Question from "../model/grammer_model/Question.js";
import Exercise from "../model/grammer_model/Exercise.js";

//create question
export const createQuestionCtrl = asyncHandler(async (req, res) => {
  const {
    question,
    optionA,
    optionB,
    optionC,
    optionD,
    correctAnswer,
    isCorrect,
  } = req.body;

  const exerciseFound = await Exercise.findById(req.params.id);

  if (!exerciseFound) {
    throw new error("تمرین پیدا نشد");
  }
  //create question
  const questions = await Question.create({
    question,
    optionA,
    optionB,
    optionC,
    optionD,
    correctAnswer,
    isCorrect,
  });

  //push question in to quiz

  exerciseFound.questions.push(questions?._id);

  //resave
  await exerciseFound.save();

  //send res
  res.json({
    status: "success",
    message: "question is created successfully",
    questions,
  });
});
