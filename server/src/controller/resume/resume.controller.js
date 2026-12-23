import fs from "fs";
import imageUploader from "#config/image-kit/imageKit.config";
import Resume from "#model/resume/resume.model";
import { validateRequestUser } from "#validations/auth/auth.validation";

/**
 * @route POST /api/resume/create
 * @param {*} req
 * @param {*} res
 * @param {*} next
 * @returns
 */
export const createResume = async (req, res, next) => {
  if (!validateRequestUser(req, res)) return;
  const userId = req.userId;
  const { title } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "Resume title required" });
  }

  try {
    const newResume = await Resume.create({ userId, title });

    return res.status(201).json({
      success: true,
      message: "Resume created successfully",
      newResume,
    });
  } catch (error) {
    console.error(`Error, while creating new resume: ${error.message}`);
    next(error);
  }
};

/**
 *  @route DELETE: /api/resume/delete/:id
 * @param {*} req
 * @param {*} res
 * @param {*} next
 * @returns
 */
export const deleteResume = async (req, res, next) => {
  if (!validateRequestUser(req, res)) return;
  const userId = req.userId;
  const { id } = req.params;
  try {
    await Resume.findOneAndDelete({ userId, _id: id });

    return res
      .status(200)
      .json({ success: true, message: "Resume deleted successfully" });
  } catch (error) {
    console.error(`Error, while deleting user resume: ${error.message}`);
    next(error);
  }
};

/**
 * @route /api/resume/:id
 * @param {*} req
 * @param {*} res
 * @param {*} next
 * @returns
 */

export const getResumeById = async (req, res, next) => {
  if (!validateRequestUser(req, res)) return;
  const userId = req.userId;
  const { id } = req.params;
  try {
    const resume = await Resume.findOne({ userId, _id: id });
    if (!resume) {
      return res
        .status(404)
        .json({ success: false, message: "Resume not found" });
    }

    resume.createdAt = undefined;
    resume.updatedAt = undefined;

    return res
      .status(200)
      .json({ success: true, message: "Resume get successfully", resume });
  } catch (error) {
    console.error(`Error, while get resume by id: ${error.message}`);
    next(error);
  }
};

/**
 * @route GET /api/resume/public/:id
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */

export const getPublicResumeById = async (req, res, next) => {
  if (!validateRequestUser(req, res)) return;
  const { id } = req.params;
  try {
    const resume = await Resume.findOne({ _id: id, public: true });
    if (!resume) {
      return res
        .status(404)
        .json({ success: false, message: "Resume not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Public resume get successfully",
      resume,
    });
  } catch (error) {
    console.error(`Error, while get resume public property: ${error.message}`);
    next(error);
  }
};

/**
 *  @route PUT /api/resume/update/:id
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */

export const updateResume = async (req, res, next) => {
  if (!validateRequestUser(req, res)) return;
  const userId = req.userId;
  const { id, resumeData, removeBackground } = req.body;
  const image = req.file;
  try {
    const jsonFormatResumeData =
      typeof resumeData === "string"
        ? JSON.parse(resumeData)
        : structuredClone(resumeData);

if (image) {
  const imageBufferData = fs.createReadStream(image.path);

  const response = await imageUploader.files.upload({
    file: imageBufferData,
    fileName: "resume.png",
    folder: "user-resumes",
  });

  if (!response.url) {
    throw new Error("ImageKit did not return an image URL");
  }

  const imageUrl = new URL(response.url);

  if (removeBackground === "true") {
    imageUrl.searchParams.set(
      "tr",
      "w-300,h-300,fo-face,z-0.75,e-bgremove"
    );
  } else {
    imageUrl.searchParams.set(
      "tr",
      "w-300,h-300,fo-face,z-0.75"
    );
  }

  jsonFormatResumeData.personal_info.image = imageUrl.toString();
}


 const updatedResume = await Resume.findOneAndUpdate(
  { userId, _id: id },
  { $set: jsonFormatResumeData },
  {
    new: true,
    runValidators: true,
  },
);

    if (!updatedResume) {
      return res
        .status(404)
        .json({ success: false, message: "Resume not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Resume updated successfully",
      updatedResume,
    });
  } catch (error) {
    console.error(`Error, while update resume: ${error.message}`);
    next(error);
  } finally {
    if (image?.path) {
      try {
        await fs.promises.unlink(image.path);
      } catch (cleanupError) {
        console.error("Temporary image cleanup failed:", cleanupError.message);
      }
    }
  }
};
