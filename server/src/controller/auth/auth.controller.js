import User from "#model/users/user.model";
import {
  loginFieldValidation,
  registrationFieldValidation,
} from "#validations/auth/auth.validation";
import {
  clearToken,
  generateToken,
  hashingPassword,
} from "#utils/auth/auth.util";

/**
 * Controller responsible for registering a new user.
 *
 * @route POST /api/auth/register
 * @param {Object} request - Express request object containing user registration details.
 * @param {Object} response - Express response object used to send the registration result.
 * @param {Function} next - Express next function for forwarding errors to error-handling middleware.
 * @returns {Promise<void>} Sends the registered user response.
 */

export const registerUser = async (req, res, next) => {
  const { name, email, password } = req.body;
  const { isValid, message } = registrationFieldValidation({
    name,
    email,
    password,
  });

  if (!isValid) {
    return res.status(400).json({ success: false, message });
  }

  try {
    const user = await User.findOne({ email });

    if (user) {
      return res
        .status(409)
        .json({ success: false, message: "User already registered " });
    }

    // create new user
    const hashedPassword = await hashingPassword(password);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = generateToken(newUser._id, res);
    newUser.password = undefined;

    return res.status(201).json({
      success: true,
      message: "User register successfully",
      token,
      newUser,
    });
  } catch (error) {
    console.error(`Error, while registering user: ${error.message}`);
    next(error);
  }
};

/**
 * @route POST /api/auth/login
 * @param {*Object} req - Express request object containing user login details.
 * @param {*Object} res - Express response object used to send the login result.
 * @param {Function} next - Express next function for forwarding errors to error-handling middleware.
 * @returns {Promise<void>} Sends the login user response.
 *
 */

export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;

  const { isValid, message } = loginFieldValidation({ email, password });

  if (!isValid) {
    return res.status(400).json({ success: false, message });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: `User doesn't exist` });
    }

    const isPasswordCorrect = user.comparePassword(password);

    if (!isPasswordCorrect) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Password" });
    }

    const token = generateToken(user._id, res);
    user.password = undefined;
    return response.status(200).json({
      success: true,
      message: "User login successfully",
      token,
      user,
    });
  } catch (error) {
    console.error(`Error, while login user: ${error.message}`);
    next(error);
  }
};

export const logoutUser = async (req, res, next) => {
  try {
    clearToken(res);
    return res
      .status(200)
      .json({ success: true, message: "User logout successfully", user: null });
  } catch (error) {
    console.error(`Error, while logout user: ${error.message}`);
    next(error);
  }
};
