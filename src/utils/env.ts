import { config } from "dotenv";

config();

type EnvType = {
  PORT?: string;
  MONGO_DB_URL?: string;
  ACCESS_TOKEN_KEY?: string;
  REFRESH_TOKEN_KEY?: string;
};

export let env: EnvType = {};

function configEnv() {
  console.log("env set");
  env = {
    PORT: process.env.PORT || "5000",
    MONGO_DB_URL: process.env.MONGO_DB_URL || "",
    ACCESS_TOKEN_KEY: process.env.ACCESS_TOKEN_SECRET_KEY || "",
    REFRESH_TOKEN_KEY: process.env.REFRESH_TOKEN_SECRET_KEY || "",
  };
  return Object.freeze(env);
}

configEnv();
