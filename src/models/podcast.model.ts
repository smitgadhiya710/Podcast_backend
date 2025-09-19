import mongoose, { Model, Schema } from "mongoose";
import { TPodcast } from "../types/podcast";

const podcastSchema = new Schema<TPodcast>(
  {
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    releaseDate: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
    },
    slug: {
      type: String,
      unique: true,
    },
  },
  { timestamps: true }
);

const Podcast: Model<TPodcast> = mongoose.model("Podcast", podcastSchema);

export default Podcast;
