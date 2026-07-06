import mongoose from "mongoose";
const Schema = mongoose.Schema;

const CourseSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      // required: true,
    },
    image: {
      type: String,
    },
    level: {
      type: String,
      required: true,
      ref: "Levels",
    },
    premium: {
      type: Boolean,
      default: false,
    },
    grammer: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Grammer",
      },
    ],
    language: {
      type: String,
      required: true,
      ref: "Languages",
    },
    story: [
      {
        sentence: String,
        audio: String,
        translate: String,
      },
    ],
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
    },
    wordsArray: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Word",
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

const Course = mongoose.model("Course", CourseSchema);
export default Course;
