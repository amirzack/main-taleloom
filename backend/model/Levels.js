import mongoose from "mongoose";
const Schema = mongoose.Schema;

const levelSchema = new Schema(
  {
    level: {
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

const Levels = mongoose.model("Levels", levelSchema);
export default Levels;
