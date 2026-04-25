import "dotenv/config";
import OpenAI from "openai";

export const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY }); // reads OPENAI_API_KEY from env
