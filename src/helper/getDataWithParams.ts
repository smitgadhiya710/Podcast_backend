import { Request } from "express";
import { FilterQuery, Model } from "mongoose";
import { TPodcast, TSearchArray } from "../types/podcast";

export const getDataWithParams = async (
  req: Request,
  model: Model<TPodcast>
): Promise<TPodcast[]> => {
  const { sort, ...restPara } = req.query as Record<string, string>;
  const sortQuery: Record<string, 1 | -1> = { createdAt: -1 };

  const andArray: TSearchArray = [];
  const orArray: TSearchArray = [];

  if (sort) {
    sort.split(",").map((i) => {
      const key = i.replace("-", "");
      sortQuery[key] = i.includes("-") ? -1 : 1;
    });
  }

  if (restPara) {
    Object.entries(restPara).forEach(([key, value]) => {
      value.split(",").forEach((val) => {
        if (value !== "All")
          return key.startsWith("and_")
            ? andArray.push({ [key.replace("and_", "")]: val })
            : orArray.push({ [key.replace("or_", "")]: val });
      });
    });
  }

  const matchedQuery: FilterQuery<TPodcast> = {};

  if (andArray.length > 0) matchedQuery.$and = andArray;
  if (orArray.length > 1) matchedQuery.$or = orArray;

  return Object.keys(req.query).length !== 0 &&
    (andArray.length >= 1 || orArray.length > 1)
    ? await model.aggregate([
        {
          $match: matchedQuery,
        },
        {
          $sort: sortQuery,
        },
      ])
    : await model.find(orArray[0]).sort(sortQuery);
};
