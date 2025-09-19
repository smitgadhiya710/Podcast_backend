import express from "express";
import {
  login,
  refreshToken,
  registartion,
} from "../controllers/user.controller";

const router = express.Router();

router.post("/register", registartion);
router.post("/login", login);
router.post("/refresh-token", refreshToken);
// router.post("/logout");

export default router;
