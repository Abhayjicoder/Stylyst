import { HfInference } from "@huggingface/inference";

const apiKey = process.env.HUGGINGFACE_API_KEY;
if (!apiKey) {
  throw new Error("HUGGINGFACE_API_KEY is not set. Add it to .env.local");
}

export const hf = new HfInference(apiKey);
