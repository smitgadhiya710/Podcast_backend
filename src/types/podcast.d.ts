import { Document } from "mongoose";

export type TPodcast = {
  title: string;
  category: string;
  language: string;
  author: string;
  releaseDate: Date;
  description: string;
  slug: string;
} & Document;

export type TSearchArray = Array<{
  title?: string;
  category?: string;
  language?: string;
  author?: string;
  releaseDate?: Date;
  description?: string;
  slug?: string;
}>;
