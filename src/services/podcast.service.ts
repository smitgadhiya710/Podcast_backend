import { Request } from "express";
import Podcast from "../models/podcast.model";
import { TPodcast } from "../types/podcast";
import { getDataWithParams } from "../helper/getDataWithParams";
import { DeleteResult, UpdateQuery, UpdateResult } from "mongoose";
import redis from "../config/redisClient";

export const createPodcastSer = async (data: object): Promise<TPodcast> => {
  return await Podcast.create(data);
};

export const getAllPodcastSer = async (req: Request): Promise<TPodcast[]> => {
  return await getDataWithParams(req, Podcast);
};

export const getPodcastSer = async (
  slug: string
): Promise<TPodcast[] | null> => {
  return await Podcast.findOne({ slug });
};

export const updatePodcastSer = async (
  slug: string,
  data: UpdateQuery<TPodcast>
): Promise<TPodcast | null> => {
  return await Podcast.findOneAndUpdate({ slug }, data, { new: true });
};

export const deletePodcastSer = async (slug: string): Promise<DeleteResult> => {
  return await Podcast.deleteOne({ slug });
};
