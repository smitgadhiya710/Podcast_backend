import express from "express";
import {
  createPodcast,
  deletePodcast,
  getAllPodcast,
  getPodcast,
  updatePodcast,
} from "../controllers/podcast.controller";
import { cache } from "../middlewares/cache.middleware";

const router = express.Router();

router.post("/", createPodcast);
router.get("/", cache("AllPodcast"), getAllPodcast);
router.get("/:slug", cache("slug"), getPodcast);
router.put("/:slug", updatePodcast);
router.delete("/:slug", deletePodcast);

export default router;
