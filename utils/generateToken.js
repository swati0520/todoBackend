import jwt from "jsonwebtoken";

function generateToken(payload, secret, options = { expiresIn: "1d" }) {
  if (!secret) throw new Error("JWT secret is required");
  return jwt.sign(payload, secret, options);
}

export default generateToken;
