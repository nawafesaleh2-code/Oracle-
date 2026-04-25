import { NextResponse } from "next/server";

export const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
} as const;

export interface ApiError {
  message: string;
  details?: unknown;
}

export interface ApiEnvelope<T> {
  data: T | null;
  error: ApiError | null;
}

export function jsonOk<T>(data: T, status = 200): NextResponse {
  const body: ApiEnvelope<T> = { data, error: null };
  return NextResponse.json(body, { status, headers: CORS_HEADERS });
}

export function jsonError(
  message: string,
  status = 400,
  details?: unknown,
): NextResponse {
  const body: ApiEnvelope<never> = {
    data: null,
    error: { message, details: details ?? undefined },
  };
  return NextResponse.json(body, { status, headers: CORS_HEADERS });
}

export function preflight(): NextResponse {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function withErrorHandling(
  fn: () => Promise<NextResponse>,
): Promise<NextResponse> {
  try {
    return await fn();
  } catch (err) {
    console.error("[api] unhandled error:", err);
    return jsonError("Internal server error", 500);
  }
}

export async function readJson<T = unknown>(
  request: Request,
): Promise<T | null> {
  try {
    return (await request.json()) as T;
  } catch {
    return null;
  }
}
