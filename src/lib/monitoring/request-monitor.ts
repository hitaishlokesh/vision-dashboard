
import { NextRequest, NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import { log } from "./logger";

export async function monitorRequest(
  request: NextRequest,
  handler: () => Promise<NextResponse>
) {
  const start = performance.now();
  const method = request.method;
  const path = request.nextUrl.pathname;

  try {
    const response = await handler();
    const duration = Math.round(performance.now() - start);

    const level =
      response.status >= 500
        ? "error"
        : response.status >= 400
        ? "warn"
        : "info";

    log(level, "api_request", {
      method,
      path,
      status: response.status,
      duration,
    });

    return response;
  } catch (error) {
    const duration = Math.round(performance.now() - start);

    log("error", "api_request_failed", {
      method,
      path,
      status: 500,
      duration,
    });

    Sentry.withScope((scope) => {
      scope.setTag("http.method", method);
      scope.setTag("http.route", path);
      scope.setExtra("duration_ms", duration);
      Sentry.captureException(error);
    });

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
