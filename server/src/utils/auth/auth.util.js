import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const hashingPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "2d",
  });

  res.cookie("JWT_TOKEN", token, {
    maxAge: 2 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV !== "development",
  });

  return token;
};

export const clearToken = (res) => {
  res.cookie("JWT_TOKEN", "", { maxAge: 0 });
};

export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
