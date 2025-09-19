import express from "express";
import cors from "cors";
import errorHandler from "./middlewares/errorHandler.middleware";
import connectDB from "./config/db";
import userRoutes from "./routes/user.routes";
import podcastRoutes from "./routes/podcast.routes";
import { env } from "../src/utils/env";
import { authenticateToken } from "./middlewares/auth.middleware";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// DB connect
connectDB();

// Routes

app.use("/auth", userRoutes);

app.use("/api", authenticateToken); // Middleware

app.use("/api/podcast", podcastRoutes);

app.use(errorHandler);

app.listen(env.PORT, () => console.log("Server is Running"));
