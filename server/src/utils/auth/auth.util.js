import bcrypt from "bcrypt";

export const hashingPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};
