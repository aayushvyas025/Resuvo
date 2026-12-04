import { verifyToken } from "#utils/auth/auth.util";

export const protectedRoute = async (req, res, next) => {
  const token = req.headers.authorization;
  try {
    if (!token) {
      res
        .status(401)
        .json({ success: false, message: "Unauthorized - token not provided" });
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      res
        .status(401)
        .json({ success: false, message: "Unauthorized - invalid token" });
    }

    req.userId = decoded.userId;

    next();
  } catch (error) {
    console.error(`Error Un-authorized: ${error.message}`);
    next(error);
  }
};
