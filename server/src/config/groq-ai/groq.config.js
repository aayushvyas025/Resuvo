import OpenAI from "openai";

const geminiAi = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL:process.env.GROQ_BASE_URL,
  maxRetries: 2,
  timeout: 60000,
});

export default geminiAi; 
