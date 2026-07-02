import type { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";
import type { UserRole } from "@prisma/client";
import { ApiError } from "../utils/ApiError.js";
import { getAccessTokenFromRequest } from "../utils/cookies.js";
import { verifyAccessToken, toAuthUser } from "../utils/jwt.js";

export const authMiddleware: RequestHandler = (req, _res, next) => {
  const token = getAccessTokenFromRequest(req);

  if (!token) {
    return next(new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required"));
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = toAuthUser(payload);
    next();
  } catch {
    next(new ApiError(StatusCodes.UNAUTHORIZED, "Invalid or expired token"));
  }
};

export const permissionMiddleware =
  (allowedRoles: readonly UserRole[]): RequestHandler =>
  (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required"));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError(StatusCodes.FORBIDDEN, "Insufficient permissions"));
    }

    next();
  };
