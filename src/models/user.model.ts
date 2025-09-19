import mongoose, { Model, Schema } from "mongoose";
import { UserModelInterface } from "../types/users";

const userSchema = new Schema<UserModelInterface>(
  {
    userName: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

const User: Model<UserModelInterface> = mongoose.model("User", userSchema);
export default User;
