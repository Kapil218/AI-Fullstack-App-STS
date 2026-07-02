import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ApiResponse } from "../../../utils/ApiResponse.js";
import { asyncHandler } from "../../../utils/asyncHandler.js";
import {
  setAuthCookies,
  clearAuthCookies,
  getRefreshTokenFromRequest,
} from "../../../utils/cookies.js";
import { authService } from "../services/auth.service.js";
import type { LoginBody } from "../types/auth.types.js";

export const login = asyncHandler(async (req: Request, res: Response) => {
  const payload = req.body as LoginBody;
  const result = await authService.login(payload);
  setAuthCookies(res, result.accessToken, result.refreshToken);
  return res
    .status(StatusCodes.OK)
    .json(new ApiResponse(StatusCodes.OK, { user: result.user }, "Login successful"));
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  clearAuthCookies(res);
  return res
    .status(StatusCodes.OK)
    .json(new ApiResponse(StatusCodes.OK, null, "Logout successful"));
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const token = getRefreshTokenFromRequest(req);
  if (!token) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json(new ApiResponse(StatusCodes.UNAUTHORIZED, null, "Refresh token missing", false));
  }
  const result = await authService.refresh(token);
  setAuthCookies(res, result.accessToken, result.refreshToken);
  return res
    .status(StatusCodes.OK)
    .json(new ApiResponse(StatusCodes.OK, { user: result.user }, "Token refreshed"));
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = authService.getMe(req.user!);
  return res
    .status(StatusCodes.OK)
    .json(new ApiResponse(StatusCodes.OK, user, "Current user"));
});
