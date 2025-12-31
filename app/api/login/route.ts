import { NextRequest, NextResponse } from "next/server";
import { loginUser } from "@/lib/mockData";
import { createErrorResponse, ErrorCode } from "@/lib/apiError";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !email.trim()) {
      return createErrorResponse("Email is required", ErrorCode.BAD_REQUEST, 400);
    }

    if (!password || !password.trim()) {
      return createErrorResponse("Password is required", ErrorCode.BAD_REQUEST, 400);
    }

    const user = loginUser(email);

    if (!user) {
      return createErrorResponse("Invalid credentials", ErrorCode.UNAUTHORIZED, 401);
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        plan: user.plan,
      },
    });
  } catch (err) {
    return createErrorResponse("Internal server error", ErrorCode.INTERNAL_SERVER_ERROR, 500);
  }
}
