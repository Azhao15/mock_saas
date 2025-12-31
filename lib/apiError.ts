import { NextResponse } from "next/server";

export const ErrorCode = {
  BAD_REQUEST: "BAD_REQUEST",
  UNAUTHORIZED: "UNAUTHORIZED",
  CONFLICT: "CONFLICT",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
} as const;

export type ErrorCodeType = (typeof ErrorCode)[keyof typeof ErrorCode];

export interface ApiErrorResponse {
  error: {
    message: string;
    code: ErrorCodeType;
  };
}

export function createErrorResponse(
  message: string,
  code: ErrorCodeType,
  status: number
): NextResponse<ApiErrorResponse> {
  return NextResponse.json(
    {
      error: {
        message,
        code,
      },
    },
    { status }
  );
}
