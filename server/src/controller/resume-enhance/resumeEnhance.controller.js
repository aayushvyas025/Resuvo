import { resumeEnhancePrompts } from "#constant/prompts/prompts.constant";
import { promptAI } from "#utils/prompt/prompt.util";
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
 * @route: PUT /api/enhance/resume/upload
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */

const enhanceUploadResume = async (req, res, next) => {
  if (!validateRequestUser(req, res)) return;
  const userId = req.userId;
  const { resumeText, title } = req.body;

  if (!resumeText.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "Resume text required" });
  }

  try {
    const extractResumeData = promptAI({
      prompt: resumeEnhancePrompts.resumeUpload,
      content: `extract data from this resume: ${resumeText}`,
    });
  } catch (error) {
    console.error(`Error, while uploading resume: ${error.message}`);
    next(error);
  }
};
