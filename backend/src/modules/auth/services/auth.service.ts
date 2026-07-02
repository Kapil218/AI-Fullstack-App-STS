import bcrypt from "bcrypt";
import { StatusCodes } from "http-status-codes";
import { ApiError } from "../../../utils/ApiError.js";
import { prisma } from "../../../config/db.config.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  toAuthUser,
} from "../../../utils/jwt.js";
import type { AuthUser } from "../../../types/express.d.js";
import type { LoginBody } from "../types/auth.types.js";

const toPublicUser = (user: AuthUser) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

export const authService = {
  async login(payload: LoginBody): Promise<{ user: AuthUser; accessToken: string; refreshToken: string }> {
    const user = await prisma.user.findUnique({
      where: { email: payload.email },
    });

    if (!user) {
      throw new ApiError(StatusCodes.UNAUTHORIZED, "Invalid email or password");
    }

    const valid = await bcrypt.compare(payload.password, user.passwordHash);
    if (!valid) {
      throw new ApiError(StatusCodes.UNAUTHORIZED, "Invalid email or password");
    }

    const authUser: AuthUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    return {
      user: authUser,
      accessToken: signAccessToken(authUser),
      refreshToken: signRefreshToken(authUser),
    };
  },

  async refresh(refreshToken: string): Promise<{ accessToken: string; refreshToken: string; user: AuthUser }> {
    try {
      const payload = verifyRefreshToken(refreshToken);
      const authUser = toAuthUser(payload);
      return {
        user: authUser,
        accessToken: signAccessToken(authUser),
        refreshToken: signRefreshToken(authUser),
      };
    } catch {
      throw new ApiError(StatusCodes.UNAUTHORIZED, "Invalid refresh token");
    }
  },

  getMe(user: AuthUser) {
    return toPublicUser(user);
  },
};
