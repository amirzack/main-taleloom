import asyncHandler from "express-async-handler";
import Course from "../model/Course.js";
import Levels from "../model/Levels.js";
import Languages from "../model/Language.js";
import User from "../model/User.js";

//create new product
//POST /api/v1/courses
//private admin
export const createCourseCtrl = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    level,
    quiz,
    wordsArray,
    language,
    story,
    premium,
    image,
  } = req.body;

  const existsCourse = await Course.findOne({ title });
  if (existsCourse) {
    throw new Error("course with title is exists");
  }

  //find the level
  const levelFound = await Levels.findOne({ slug: level });
  if (!levelFound) {
    throw new Error(
      "level not found !!! please first level create or check level name"
    );
  }
  //find the language
  const languageFound = await Languages.findOne({ slug: language });
  if (!languageFound) {
    throw new Error(
      "language not found !!! please first language create or check language name"
    );
  }

  //create course
  const course = await Course.create({
    title,
    description,
    level,
    quiz,
    wordsArray,
    premium,
    language,
    story,
    image,
  });
  //push course into level
  levelFound.course.push(course._id);
  //resave
  await levelFound.save();

  //push course into language
  languageFound.course.push(course._id);
  await languageFound.save();

  //send res
  res.json({
    status: "success",
    message: "course is created successfully",
    course,
  });
});

//fetch all courses
//GET api/v1/courses
//public
export const getCoursesCtrl = asyncHandler(async (req, res) => {
  let courseQuery = Course.find();
  if (req.query.title) {
    courseQuery = courseQuery.find({
      title: { $regex: req.query.title, $options: "i" },
    });
  }
  if (req.query.level) {
    courseQuery = courseQuery.find({
      levels: { $regex: req.query.level, $options: "i" },
    });
  }
  if (req.query.language) {
    courseQuery = courseQuery.find({
      language: { $regex: req.query.language, $options: "i" },
    });
  }

  const courses = await courseQuery;

  res.json({
    status: "success",
    courses,
  });
});

//fetch new courses
//GET api/v1/courses/new
//public
export const getNewCourseCtrl = asyncHandler(async (req, res) => {
  let courseQuery = Course.find();
  let courses = [];

  // Sort by createdAt in descending order and limit to 5 courses
  courseQuery = await courseQuery.sort({ createdAt: -1 }).limit(5);

  courseQuery.forEach((course) => {
    courses.push({
      id: course._id,
      title: course.title,
      level: course.level,
      image: course.image,
      premium: course.premium,
    });
  });

  res.json({
    status: "success",
    courses,
  });
});

//fetch explore courses
//GET api/v1/courses/explore
//public
export const filteredCourseCtrl = asyncHandler(async (req, res) => {
  let matchStage = {};

  if (req.query.title) {
    matchStage.title = { $regex: req.query.title, $options: "i" };
  }
  if (req.query.level) {
    matchStage.levels = { $regex: req.query.level, $options: "i" };
  }
  if (req.query.language) {
    matchStage.language = { $regex: req.query.language, $options: "i" };
  }

  const courses = await Course.aggregate([
    { $match: matchStage },
    { $sample: { size: 10 } },
  ]);

  res.json({
    status: "success",
    courses,
  });
});

//fetch explore course with level
//GET api/v1/courses/filter/:level
//public
export const getExploreCourseCtrl = asyncHandler(async (req, res) => {
  const { level } = req.params;
  const data = await Levels.find({ slug: level }).populate("course");

  console.log(data);
  if (!data) {
    throw new Error("Level not found");
  }
  res.json({
    status: "success",
    message: "course list fetch successfully",
    data,
  });
});

//fetch single course
//GET api/v1/courses/:id
//public
export const getSingleCourseCtrl = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const data = await Course.findById(id).populate([
    { path: "grammer" },
    { path: "wordsArray" },
  ]);

  console.log(data);
  if (!data) {
    throw new Error("course not found");
  }
  res.json({
    status: "success",
    message: "single course is served",
    data,
  });
});

//update single course
//PUT api/v1/courses/:id
//private admin
export const updateCourseCtrl = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    image,
    levels,
    story,
    audio,
    grammer,
    words,
    storyTranslate,
  } = req.body;
  const course = await Course.findByIdAndUpdate(
    req.params.id,
    {
      title,
      description,
      image,
      levels,
      story,
      storyTranslate,
      audio,
      grammer,
      words,
    },
    { new: true }
  );
  res.json({
    status: "success",
    message: "single course is updated successfully",
    course,
  });
});

//delete single course
//DELETE api/v1/courses/:id
//private admin
export const deleteCourseCtrl = asyncHandler(async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({
    status: "success",
    message: "single course is deleted successfully",
  });
});

//add to fav list
//GET api/v1/courses/add-to-fav/:id
//public
export const addToFavCtrl = asyncHandler(async (req, res) => {
  const { userId, courseId } = req.body;
  const userFound = await User.findById(userId);

  if (!userFound) {
    throw new Error("user not found");
  }

  userFound.favoriteList.push(courseId);
  await userFound.save();

  res.json({
    status: "success",
    message: "course Add to favorites list successfully",
  });
});

//delete from fav list
//update api/v1/courses/add-to-fav/:id
//private
export const deleteFromFavCtrl = asyncHandler(async (req, res) => {
  const { userId, courseId } = req.body;

  const deleteCourse = await User.findByIdAndUpdate(
    userId,
    {
      $pull: { favoriteList: courseId },
    },
    { new: true }
  );

  if (!deleteCourse) {
    return res.status(404).json({
      status: "error",
      message: "User not found",
    });
  }
  res.json({
    status: "success",
    message: "remove item successfully",
  });
});
