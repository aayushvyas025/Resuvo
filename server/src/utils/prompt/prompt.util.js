import geminiAi from "#config/gemini-ai/gemini.config";

export const promptAI = async ({ prompt, content, jsonFormat = false }) => {
  if (!prompt.trim() || !content.trim()) return;
  try {
    const response = await geminiAi.chat.completions.create({
      model: process.env.GEMINI_MODEL,
      messages: [
        { role: "system", content: prompt },
        { role: "user", content: content },
      ],
      response_format: jsonFormat ? { type: "json_object" } : { type: "text" },
    });
    return response?.choices?.[0]?.message ?? null;
  } catch (error) {
    console.error(`Error, while prompting gemini: ${error.message}`);
    throw error;
  }
};
