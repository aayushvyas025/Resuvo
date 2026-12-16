
const EMAIL_REGEX =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const authFieldsValidation = (
  state,
  { name, email, password } = {}
) => {
  if (!["register", "login"].includes(state)) {
    return {
      isValid: false,
      field: "state",
      message: "Invalid authentication operation",
    };
  }

  if (state === "register") {
    if (typeof name !== "string" || !name.trim()) {
      return {
        isValid: false,
        field: "name",
        message: "User name required",
      };
    }
  }

  if (typeof email !== "string" || !email.trim()) {
    return {
      isValid: false,
      field: "email",
      message: "User email required",
    };
  }

  if (!isValidEmail(email)) {
    return {
      isValid: false,
      field: "email",
      message: "Invalid user email",
    };
  }

  if (typeof password !== "string" || password.length === 0) {
    return {
      isValid: false,
      field: "password",
      message: "User password required",
    };
  }

  if (password.length < 6) {
    return {
      isValid: false,
      field: "password",
      message: "Password must be at least 6 characters",
    };
  }

  return {
    isValid: true,
    field: null,
    message: null,
  };
};

export function isValidEmail(email) {
  const trimmed = email.trim();

  if (trimmed.length > 254) return false;

  const parts = trimmed.split("@");

  if (parts.length !== 2) return false;

  const [localPart] = parts;

  if (localPart.length > 64) return false;

  return EMAIL_REGEX.test(trimmed);
}

