import User from "#model/users/user.model";
import { registrationFieldValidation } from "#validations/auth/auth.validation";
import { generateToken, hashingPassword } from "../../utils/auth/auth.util";

/**
 * Controller responsible for registering a new user.
 *
 * @route POST /api/users/register
 * @param {Object} request - Express request object containing user registration details.
 * @param {Object} response - Express response object used to send the registration result.
 * @param {Function} next - Express next function for forwarding errors to error-handling middleware.
 * @returns {Promise<void>} Sends the registered user response.
 */

export const registerUser = async (request, response, next) => {
  const { name, email, password } = request.body;
  const { isValid, message } = registrationFieldValidation({
    name,
    email,
    password,
  });

  if (!isValid) {
    return response.status(400).json({ success: false, message });
  }

  try {
    const user = await User.findOne({ email });

    if (user) {
      return response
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
    
   generateToken();     

    return response
      .status(201)
      .json({ success: true, message: "User register successfully", newUser });
  } catch (error) {
    console.error(`Error, while registering user: ${error.message}`);
    next(error);
  }
};
