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
    const message = response?.choices?.[0]?.message;

    if (!message.content) {
      throw new Error("AI returned an empty response");
    }

    return message.content;
  } catch (error) {
    console.error(`Error, while prompting gemini: ${error.message}`);
    throw error;
  }
};
