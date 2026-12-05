import mongoose from "mongoose";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const registrationFieldValidation = ({ name, email, password }) => {
  if (typeof name !== "string" || !name.trim()) {
    return { isValid: false, message: "User name required" };
  }

  if (typeof email !== "string" || !email.trim()) {
    return { isValid: false, message: "User email required" };
  }

  const validEmail = isValidEmail(email);

  if (!validEmail) {
    return { isValid: false, message: "Invalid user email" };
  }

  if (typeof password !== "string" || !password.trim()) {
    return { isValid: false, message: "User password required" };
  }

  if (password.length < 6) {
    return {
      isValid: false,
      message: "Password must be at least 6 characters",
    };
  }

  return { isValid: true, message: null };
};

export const loginFieldValidation = ({ email, password }) => {
  if (typeof email !== "string" || !email.trim()) {
    return { isValid: false, message: "User email required" };
  }

  const validEmail = isValidEmail(email);

  if (!validEmail) {
    return { isValid: false, message: "Invalid user email" };
  }

  if (typeof password !== "string" || !password.trim()) {
    return { isValid: false, message: "User password required" };
  }

  if (password.length < 6) {
    return {
      isValid: false,
      message: "Password must be at least 6 characters",
    };
  }

  return { isValid: true, message: null };
};

export function isValidEmail(email) {
  const trimmed = String(email).trim();
  if (trimmed.length > 254) return false;
  const localPart = trimmed.split("@")[0];
  if (localPart.length > 64) return false;

  return EMAIL_REGEX.test(trimmed);
}

export function validateUserId(id) {
  return { validId: mongoose.Types.ObjectId.isValid(id) };
}

export const validateRequestUser = (req, res) => {
  const { validId } = validateUserId(req.userId);

  if (!validId) {
    res.status(400).json({ success: false, message: "Invalid userId" });

    return false;
  }

  return true;
};
