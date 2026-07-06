
import Admin from "../model/admin.js";
import getTokenFromHeader from "../utils/getTokenFromHeader.js";
import { verifyToken } from "../utils/verifyToken.js";

export const isLogin = (req, res, next) => {
  //get token from header
  const token = getTokenFromHeader(req);

  //verifythe token
  const decodedUser = verifyToken(token);

  //save the user into req
  if (!decodedUser) {
    throw new Error("Invalid/Expired token , please login again");
  } else {
    req.user = decodedUser?.id;
    next();
  }
};

export const isAdmin = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Access denied" });
  }

  const admin = await Admin.findOne({ _id: req.user });
  if (!admin) {
    return res
      .status(403)
      .json({ message: "Access denied, admin role required" });
  }

  next();
};


