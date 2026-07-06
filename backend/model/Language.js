import mongoose from "mongoose";
const Schema = mongoose.Schema;

const languageSchema = new Schema(
  {
    languageTitle: {
      type: String,
      required: true,
    },
    slug: { type: String, required: true },
    course: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Languages = mongoose.model("Languages", languageSchema);
export default Languages;
