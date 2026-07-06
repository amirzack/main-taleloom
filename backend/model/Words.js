import mongoose from "mongoose";
const Schema = mongoose.Schema;

const wordSchema = new Schema(
  {
    word: {
      type: String,
      required: true,
    },
    word_type: {
      type: String,
      required: true,
    },
    plural: {
      type: String,
    },
    translate: {
      type: String,
      required: true,
    },
    audio: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Word = mongoose.model("Word", wordSchema);
export default Word;
