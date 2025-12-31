import { NextRequest, NextResponse } from "next/server";
import { mockUsers, setCurrentUser } from "@/lib/mockData";
import { createErrorResponse, ErrorCode } from "@/lib/apiError";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name } = body;

    if (!email || !email.trim()) {
      return createErrorResponse("Email is required", ErrorCode.BAD_REQUEST, 400);
    }

    if (!password || !password.trim()) {
      return createErrorResponse("Password is required", ErrorCode.BAD_REQUEST, 400);
    }

    if (!name || !name.trim()) {
      return createErrorResponse("Name is required", ErrorCode.BAD_REQUEST, 400);
    }

    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
      return createErrorResponse("User already exists", ErrorCode.CONFLICT, 409);
    }

    const newUser = {
      id: String(mockUsers.length + 1),
      email,
      name,
      plan: 'free' as const,
    };

    mockUsers.push(newUser);
    setCurrentUser(newUser);

    return NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        plan: newUser.plan,
      },
      redirectTo: '/onboarding',
    });
  } catch (err) {
    return createErrorResponse("Internal server error", ErrorCode.INTERNAL_SERVER_ERROR, 500);
  }
}
