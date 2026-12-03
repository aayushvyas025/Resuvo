import User from "#model/users/user.model";
import { validateUserId } from "#validations/auth/auth.validation";

export const getUserById = async (req, res, next) => {
  const id = req.userId;
  const { validId } = validateUserId(id);

  if (!validId) {
    return res.status(400).json({ success: false, message: "Invalid userId" });
  }

  try {
    const user = await User.findById(id);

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
