import { Request, Response } from "express";
import { errorRes, successRes } from "../utils/responce";
import {
  createPodcastSer,
  deletePodcastSer,
  getAllPodcastSer,
  getPodcastSer,
  updatePodcastSer,
} from "../services/podcast.service";
import { TPodcast } from "../types/podcast";
import Podcast from "../models/podcast.model";
import { createSlug } from "../helper/createSlug";
import redis from "../config/redisClient";

export const createPodcast = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const data: TPodcast = req.body;
    const slug: string = await createSlug(req.body.title, Podcast);
    const podcast: TPodcast = await createPodcastSer({
      ...data,
      slug: slug,
    });

    await redis.del("podcast-all");
    successRes({
      res,
      data: podcast,
      message: "podcast created successfully",
      status: 201,
    });
  } catch (error) {
    return errorRes({
      res,
      error,
      message: "something went wrong",
      status: 501,
    });
  }
};

export const getAllPodcast = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const podcast: TPodcast[] = await getAllPodcastSer(req);

    await redis.set(
      `AllPodcast-${req.url}`,
      JSON.stringify(podcast),
      "EX",
      60 * 60
    );
    successRes({
      res,
      data: podcast,
      message: "podcast Fetched",
      status: 200,
    });
  } catch (error) {
    errorRes({
      res,
      error,
      message: "something went wrong",
      status: 500,
    });
  }
};
export const getPodcast = async (req: Request, res: Response): Promise<any> => {
  try {
    const { slug } = req.params as Record<string, string>;
    const podcast = await getPodcastSer(slug);

    redis.set(`slug-${req.url}`, JSON.stringify(podcast), "EX", 60);
    successRes({
      res,
      data: podcast,
      message: "successfull",
      status: 200,
    });
  } catch (error) {
    return errorRes({
      res,
      error,
      message: "something went wrong",
      status: 500,
    });
  }
};

export const updatePodcast = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const { slug } = req.params as Record<string, string>;
    const data: TPodcast = req.body;
    const generateSlug = await createSlug(data.title, Podcast);
    const podcast = await updatePodcastSer(slug, {
      ...data,
      slug: generateSlug,
    });

    await redis.del("podcast-all");
    await redis.del(`podcast-${slug}`);
    successRes({
      res,
      data: podcast,
      message: "podcast updated",
      status: 200,
    });
  } catch (error) {
    return errorRes({
      res,
      error,
      message: "something went wrong",
      status: 500,
    });
  }
};

export const deletePodcast = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const { slug } = req.params as Record<string, string>;
    await deletePodcastSer(slug);

    await redis.del("podcast-all");
    await redis.del(`podcast-${slug}`);
    successRes({
      res,
      data: null,
      message: "podcast Delete successfully",
      status: 201,
    });
  } catch (error) {
    return errorRes({
      res,
      error,
      message: "invalid slug",
      status: 500,
    });
  }
};
