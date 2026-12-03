import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const hashingPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

export const generateToken = () => {};
