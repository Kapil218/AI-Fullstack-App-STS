import type { Response } from "express";
import { env } from "../config/env.js";

const ACCESS_COOKIE = "access_token";
const REFRESH_COOKIE = "refresh_token";

const cookieOptions = {
  httpOnly: true,
  secure: env.COOKIE_SECURE,
  sameSite: "strict" as const,
  path: "/",
};

export const setAuthCookies = (
  res: Response,
  accessToken: string,
  refreshToken: string,
): void => {
  res.cookie(ACCESS_COOKIE, accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000,
  });
  res.cookie(REFRESH_COOKIE, refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const clearAuthCookies = (res: Response): void => {
  res.clearCookie(ACCESS_COOKIE, cookieOptions);
  res.clearCookie(REFRESH_COOKIE, cookieOptions);
};

export const getAccessTokenFromRequest = (req: {
  cookies?: Record<string, string>;
}): string | undefined => {
  return req.cookies?.[ACCESS_COOKIE];
};

export const getRefreshTokenFromRequest = (req: {
  cookies?: Record<string, string>;
}): string | undefined => {
  return req.cookies?.[REFRESH_COOKIE];
};
