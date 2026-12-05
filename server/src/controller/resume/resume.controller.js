import Resume from "#model/resume/resume.model";
import { validateUserId } from "#validations/auth/auth.validation";

const createResume = async (req, res, next) => {
  const userId = req.userId;
  const { title } = request.body;
  const { validId } = validateUserId(userId);

  if (!validId) {
    return res.status(400).json({ success: false, message: "Invalid userId" });
  }

  if (typeof title !== "string" || !title.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "Resume title required" });
  }

  try {
    const newResume = await Resume.create({ userId, title });

    return res
      .status(201)
      .json({
        success: true,
        message: "Resume created successfully",
        resume: newResume,
      });
  } catch (error) {
    console.error(`Error, while creating new resume: ${error.message}`);
    next(error);
  }
};
