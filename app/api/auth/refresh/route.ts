import { NextRequest, NextResponse } from "next/server";
import { verifyToken, signToken } from "@/lib/jwt";
import { User } from "@/types/user";

export async function POST(request: NextRequest) {
  const authToken = request.cookies.get("auth_token")?.value;
  if (!authToken) {
    const response = NextResponse.json(
      { error: "No auth token provided" },
      { status: 401 },
    );
    response.cookies.delete("auth_token");
    return response;
  }

  const user = verifyToken<User>(authToken);

  if (!user) {
    const response = NextResponse.json(
      { error: "Invalid or expired auth token" },
      { status: 401 },
    );
    response.cookies.delete("auth_token");
    return response;
  }

  const { id, email, isAdmin } = user;
  const newToken = signToken({id, email, isAdmin});
  if (!newToken) {
    const response = NextResponse.json(
      { error: "Failed to refresh token" },
      { status: 500 },
    );
    response.cookies.delete("auth_token");
    return response;
  }
  
  const response = NextResponse.json({ message: "Token refreshed" });
  response.cookies.set({
    name: "auth_token",
    value: newToken,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60,
  });
  return response;
}
