import expressAsyncHandler from "express-async-handler";
import User from "../model/User.js";
import { verifyToken } from "../utils/verifyToken.js";

export const mustAuth = expressAsyncHandler(async (req, res, next) => {
  const { authorization } = req.headers;
  const token = authorization.split(" ")[1];
  if (!token) return res.status(403).json({ error: "Unauthorized" });
  const payload = verifyToken(token);
  const id = payload.id;
  const user = await User.findOne({ _id: id });

  if (!user) return res.status(403).json({ error: "Unauthorized request!" });

  req.user = {
    status: "success",
    message: "Token verified and profile is available.",
    userId: user._id,
  };

  next();
});
