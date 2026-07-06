import User from "../model/User.js";
import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";
import getTokenFromHeader from "../utils/getTokenFromHeader.js";
import { verifyToken } from "../utils/verifyToken.js";
import Admin from "../model/admin.js";

// register user
//POST /api/v1/users/register
//admin privillage
export const registerUserCtrl = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new Error("User already exists");
  }
  //hash user password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  //save new user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });
  res.status(201).json({
    status: "success",
    message: "user create successfully",
  });
});

// login user
//POST /api/v1/users/login
//public
export const loginUserCtrl = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  console.log("success");
  const user = await User.findOne({ email });
  if (user && (await bcrypt.compare(password, user?.password))) {
    console.log("success");
    res.json({
      status: "success",
      message: "User logged in successfully",
      token: generateToken(user?._id),
    });
  } else {
    throw new Error("invalid login credentials");
  }
});

// get user profile
//GET /api/v1/users/profile
//public
export const getUserCtrl = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  res.status(200).json({
    status: "success",
    message: "user fetch successfully",
    user: {
      name: user.name,
      sub: user.isSubscriber,
      favList: user.favoriteList,
    },
  });
});

// get user course
//GET /api/v1/users/course
//public
export const getUserCourseCtrl = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const user = await User.findById(userId).populate("favoriteList");
  if (!user) {
    throw new Error("User not found");
  }
  res.status(200).json({
    status: "success",
    message: "user fetch successfully",
    list: user.favoriteList,
  });
});

// login Admin
//POST /api/v1/users/login
//public
export const loginAdminCtrl = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  console.log(admin);
  if (admin && (await bcrypt.compare(password, admin?.password))) {
    res.json({
      status: "success",
      message: "User logged in successfully",
      token: generateToken(admin?._id),
    });
  } else {
    throw new Error("invalid login credentials");
  }
});
