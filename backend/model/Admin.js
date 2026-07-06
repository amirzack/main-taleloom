import mongoose from "mongoose";

const Schema = mongoose.Schema;

const AdminSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    number: { type: String },
  },
  {
    timestamps: true, //this will add createdAt and updatedAt fields to the collection automatically
  }
);

const Admin = mongoose.model("Admin", AdminSchema);
export default Admin;
