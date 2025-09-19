import { Document } from "mongoose";

export interface UserModelInterface extends Document {
  userName: string;
  password: string;
  email: string;
  phone: number;
}

export type UserLoginInt = {
  userName: string;
  password: string;
};
