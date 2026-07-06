import asyncHandler from "express-async-handler";
import Languages from "../model/Language.js";

//create new language
//POST /api/v1/levels
//admin private
export const createLanguagesCtrl = asyncHandler(async (req, res) => {
  const { languageTitle, slug } = req.body;
  const languageFound = await Languages.findOne({ languageTitle });
  if (languageFound) {
    throw new Error("language is exists");
  }
  const newLanguage = await Languages.create({
    languageTitle,
    slug,
  });
  res.json({
    status: "success",
    message: "language created",
    newLanguage,
  });
});

//fetch all languages
//get /api/v1/levels
//public
export const getAllLanguagesCtrl = asyncHandler(async (req, res) => {
  const allLanguages = await Languages.find();
  res.json({
    status: "success",
    message: "all languages served",
    allLanguages,
  });
});

//delete level
//post /api/v1/levels
//private admin
export const deleteLanguagesCtrl = asyncHandler(async (req, res) => {
  await Languages.findByIdAndDelete(req.params.id);
  res.json({
    status: "success",
    message: "language deleted",
  });
});
