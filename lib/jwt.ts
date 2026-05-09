import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export function signToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET!, { expiresIn: "1h" });
}

export function verifyToken<T>(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET!) as T;
  } catch (err) {
    return null;
  }
}
