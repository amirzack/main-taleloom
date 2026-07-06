import mongoose from "mongoose";

const Schema = mongoose.Schema;

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    number: { type: String },
    favoriteList: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],
    isSubscriber: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, //this will add createdAt and updatedAt fields to the collection automatically
  }
);

const User = mongoose.model("User", UserSchema);
export default User;
