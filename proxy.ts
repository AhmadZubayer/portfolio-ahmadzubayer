import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import {
  claimVisit,
  collectVisit,
  getVisitorKey,
  holdVisit,
  isTrackable,
  needsHints,
  releaseVisit,
  sendVisitAlert,
  TurnVisitTrack,
} from "@/lib/visitorAlert";
import visitors from "@/library/visitors.json";

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const response = NextResponse.next();

  if (!TurnVisitTrack || !isTrackable(request)) {
    return response;
  }

  const key = getVisitorKey(request);
  const visit = collectVisit(request);
  response.headers.set("Accept-CH", visitors.acceptHints);

  if (needsHints(request)) {
    response.headers.set("Critical-CH", visitors.criticalHints);
    event.waitUntil(holdVisit(key, visit));
    return response;
  }

  releaseVisit(key);
  if (claimVisit(key)) {
    event.waitUntil(sendVisitAlert(visit));
    response.cookies.set(visitors.cookieName, "1", {
      maxAge: visitors.cookieHours * 60 * 60,
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  }

  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|.*\\..*).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
