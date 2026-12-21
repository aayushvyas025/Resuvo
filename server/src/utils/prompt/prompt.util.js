import geminiAi from "#config/groq-ai/groq.config";

export const promptAI = async ({ prompt, content, jsonFormat = false }) => {
  if (
    typeof prompt !== "string" ||
    typeof content !== "string" ||
    !prompt.trim() ||
    !content.trim()
  ) {
    throw new Error("Prompt and content are required");
  }
  try {
    const response = await geminiAi.chat.completions.create({
      model: process.env.GROQ_MODEL,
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
    console.error("Error while prompting Groq:", {
      message: error.message,
      status: error.status,
      code: error.code,
    });
    throw error;
  }
};
