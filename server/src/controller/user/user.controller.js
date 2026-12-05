import Resume from "#model/resume/resume.model";
import User from "#model/users/user.model";
import { validateUserId } from "#validations/auth/auth.validation";

/**
 * @route GET: /api/users/data
 * @param {*} req
 * @param {*} res
 * @param {*} next
 * @returns
 */
export const getUserById = async (req, res, next) => {
  const userId = req.userId;
  const { validId } = validateUserId(userId);

  if (!validId) {
    return res.status(400).json({ success: false, message: "Invalid userId" });
  }

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // undefined the user
    user.password = undefined;

    return res.status(200).json({
      success: true,
      message: "Get user successfully",
      userId: user,
    });
  } catch (error) {
    console.error(`Error, while get user: ${error.message}`);
    next(error);
  }
};

/**
 * @route GET: /api/users/resumes
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */

export const getUserResumes = async (req, res, next) => {
  const userId = req.userId;
  const { validId } = validateUserId(userId);

  if (!validId) {
    return res.status(400).json({ success: false, message: "Invalid userId" });
  }

  try {
    const resumes = await Resume.find({ userId });

    return res
      .status(200)
      .json({
        success: true,
        message:
          resumes.length === 0
            ? "No resume created"
            : "Resumes get successfully",
        resumes,
      });
  } catch (error) {
    console.error(`Error, while get user resumes: ${error.message}`);
    next(error);
  }
};
