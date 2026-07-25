import jwt from "jsonwebtoken";

export const generateJwt = (data) => {
  return jwt.sign(data, process.env.JWT_SECRET, { expiresIn: "3h" });
};
export const verifyJwt = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
