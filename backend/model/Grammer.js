import mongoose from "mongoose";
const Schema = mongoose.Schema;

const grammerSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    example: { type: String, required: true },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Grammer = mongoose.model("Grammer", grammerSchema);
export default Grammer;
