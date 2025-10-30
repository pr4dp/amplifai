import { NextResponse, type NextRequest } from "next/server";
import {
  getUserFromSession,
  updateUserSessionExpiration,
} from "./auth/session";
const protectedRoutes = ["/dashboard", "/companies"];

export async function proxy(request: NextRequest) {
  const { authResponse, user } = await middlewareAuth(request);

  // If auth failed, return redirect immediately without updating session
  if (authResponse) {
    return authResponse;
  }

  // Clone the request headers
  const requestHeaders = new Headers(request.headers);

  // Attach user information to request headers if user exists
  if (user) {
    requestHeaders.set("x-user-id", user.id.toString());
    requestHeaders.set("x-user-data", JSON.stringify(user));
  }

  // Create response with modified headers
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // Only update session for protected routes where user is authenticated
  if (protectedRoutes.includes(request.nextUrl.pathname)) {
    await updateUserSessionExpiration({
      set: (key, value, options) => {
        response.cookies.set({ ...options, name: key, value });
      },
      get: (key) => request.cookies.get(key),
    });
  }

  return response;
}

async function middlewareAuth(
  request: NextRequest
): Promise<{ authResponse: NextResponse | undefined; user: any }> {
  console.log(request.nextUrl.pathname);

  if (protectedRoutes.includes(request.nextUrl.pathname)) {
    const user = await getUserFromSession({
      get: (key) => request.cookies.get(key),
    });

    if (!user) {
      return {
        authResponse: NextResponse.redirect(new URL("/login", request.url)),
        user: null,
      };
    }

    return { authResponse: undefined, user };
  }

  return { authResponse: undefined, user: null };
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
  ],
};
