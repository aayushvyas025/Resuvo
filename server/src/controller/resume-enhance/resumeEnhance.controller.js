import Resume from "#model/resume/resume.model";
import { promptAI } from "#utils/prompt/prompt.util";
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
    const enhanceProfessionalSummary = await promptAI({
      prompt: resumeEnhancePrompts.professionalSummary,
      content: userContent,
    });

    if (!enhanceProfessionalSummary) {
      return res.status(502).json({
        success: false,
        message: "Unable to generate enhanced professional summary",
      });
    }
    return response.status(201).json({
      success: true,
      message: "Enhance professional summary generated successfully",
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
  if (!validateRequestUser(req, res)) return;
  const { userContent } = req.body;
  if (!userContent) {
    return response.status(400).json({
      success: false,
      message: "Resume Job description required",
    });
  }
  try {
    const enhanceJobDescription = await promptAI({
      prompt: resumeEnhancePrompts.jobDescription,
      content: userContent,
    });
    if (!enhanceJobDescription) {
      return res.status(502).json({
        success: false,
        message: '"Unable to generate enhanced  job description',
      });
    }

    return res.status(201).json({
      success: true,
      message: "Enhance professional summary generated successfully",
      enhanceJobDescription,
    });
  } catch (error) {
    console.error(
      `Error, while enhancing resume job description: ${error.message}`,
    );
    next(error);
  }
};

/**
 * @route: POST /api/enhance/resume/upload
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */

export const enhanceUploadResume = async (req, res, next) => {
  if (!validateRequestUser(req, res)) return;
  const userId = req.userId;
  const { resumeText, title } = req.body;
  // console.log("RESUME TEXT", resumeText);
  // console.log("TITLE", title);

  if (!resumeText.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "Missing required fields" });
  }

  try {
    const response = await promptAI({
      prompt: resumeEnhancePrompts.resumeUpload,
      content: resumeEnhancePrompts.userResumePrompt(resumeText),
      jsonFormat: true,
    });

    console.log("AI RAW RESPONSE:", response);
    console.log("AI RESPONSE TYPE:", typeof response);

    const extractedResumeData =  typeof response === "string"
    ? JSON.parse(response)
    : response;

    console.log("EXTRACTED RESUME DATA:", extractedResumeData);
    const newResume = await Resume.create({
      userId,
      title,
      ...extractedResumeData,
    });

    return res.status(201).json({
      success: true,
      message: "Resume upload successfully",
      resumeId: newResume._id,
    });
  } catch (error) {
    console.error(`Error, while uploading resume: ${error.message}`);
    next(error);
  }
};
