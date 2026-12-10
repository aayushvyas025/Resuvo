export const promptAI = async ({ prompt, content }) => {
  if (!prompt && !content) return;
  try {
    const response = await geminiAi.chat.completions.create({
      model: process.env.GEMINI_MODEL,
      messages: [
        { role: "system", content: prompt },
        { role: "user", content: content },
      ],
    });
    return response?.choices?.[0]?.message ?? null;
  } catch (error) {
    console.error(`Error, while prompting gemini: ${error.message}`);
    return error;
  }
};
