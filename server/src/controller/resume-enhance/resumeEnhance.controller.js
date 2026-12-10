import geminiAi from "#config/gemini-ai/gemini.config";
import { resumeEnhancePrompts } from "#constant/prompts/prompts.constant";
import { validateRequestUser } from "#validations/auth/auth.validation";

/**
 * @route POST: /api/enhance/resume/professional-summary
 * @param {*} req
 * @param {*} res
 * @param {*} next
 * @returns
 */
export const enhanceProfessionalSummary = async (req, res, next) => {
  if (!validateRequestUser(req, res)) return;
  const { userContent } = request.body;

  if (!userContent) {
    return response.status(400).json({
      success: false,
      message: "Resume professional summary required",
    });
  }

  try {
    const response = await geminiAi.chat.completions.create({
      model: process.env.GEMINI_MODEL,
      messages: [
        { role: "system", content: resumeEnhancePrompts.professionalSummary },
        { role: "user", content: userContent },
      ],
    });

    const enhanceProfessionalSummary = response.choices[0].message;

    return response
      .status(201)
      .json({
        success: true,
        message: "Enhance professional summary successfully",
        enhanceProfessionalSummary,
      });
  } catch (error) {
    console.error(
      `Error, while enhancing resume professional summary: ${error.message}`,
    );
    next(error);
  }
};


/**
 * @route POST: api/enhance/resume/job-description
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 */

export const enhanceJobDescription = async (req, res, next) => {
    if(!validateRequestUser(req, res)) return; 
    const {userContent} = req.body; 
     if (!userContent) {
    return response.status(400).json({
      success: false,
      message: "Resume Job description required",
    });
  }
 try {
    const response = await geminiAi.chat.completions.create({
        
    })
 } catch (error) {
    console.error(`Error, while enhancing resume job description: ${error.message}`); 
    next(error); 
 }
}