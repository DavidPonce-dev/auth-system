"use server";
import { cookies } from "next/headers";
import { signToken, verifyToken } from "@/lib/jwt";
import {
  UserLoginRes,
  UserLoginReq,
  UserRegisterReq,
  UserRegisterRes,
  User,
} from "../types/user";

const cookieConfig = {
  maxAge: 60 * 60 * 24 * 7, // 1 week,
  path: "/",
  httpOnly: true, // only accessible by the server
  domain: process.env.HOST ?? "localhost",
  secure: process.env.NODE_ENV === "production",
};

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;
  if (!token) return false;
  if (!verifyToken(token)) return false;
  return true;
}

export async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) return null;

  const user = verifyToken<User>(token);
  return user;
}

export async function registerService({
  email,
}: UserRegisterReq): Promise<UserRegisterRes> {
  return {
    error: null,
    message: "User registered successfully",
    user: {
      id: 1,
      email,
    },
  };
}

export async function loginService({
  email,
}: UserLoginReq): Promise<UserLoginRes> {
  const cookieStore = await cookies();

  const user = { id: 1, email, isAdmin: false };

  const token = signToken(user);

  cookieStore.set("auth_token", token, cookieConfig);

  return {
    error: null,
    message: "Login successful",
    user: { ...user, token },
  };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete({ name: "auth_token", path: "/" });
}
