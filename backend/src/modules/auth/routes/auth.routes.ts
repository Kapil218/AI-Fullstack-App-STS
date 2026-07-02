import { Router } from "express";
import { validate } from "../../../middlewares/validate.middleware.js";
import { authMiddleware } from "../../../middlewares/auth.middleware.js";
import { loginRateLimitMiddleware } from "../../../middlewares/rateLimit.middleware.js";
import { loginBodySchema } from "../validators/auth.validators.js";
import { login, logout, refresh, me } from "../controllers/auth.controller.js";

const router = Router();

/**
 * @openapi
 * /api/v1/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login with email and password
 */
router.post("/login", loginRateLimitMiddleware, validate({ body: loginBodySchema }), login);

/**
 * @openapi
 * /api/v1/auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Logout current user
 */
router.post("/logout", authMiddleware, logout);

/**
 * @openapi
 * /api/v1/auth/refresh:
 *   post:
 *     tags: [Auth]
 *     summary: Refresh access token
 */
router.post("/refresh", refresh);

/**
 * @openapi
 * /api/v1/auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Get current authenticated user
 */
router.get("/me", authMiddleware, me);

export default router;
