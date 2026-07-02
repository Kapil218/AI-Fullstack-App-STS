import { Router } from "express";
import { UserRole } from "@prisma/client";
import { validate } from "../../../middlewares/validate.middleware.js";
import {
  authMiddleware,
  permissionMiddleware,
} from "../../../middlewares/auth.middleware.js";
import {
  listUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";
import {
  createUserBodySchema,
  updateUserBodySchema,
  listUsersQuerySchema,
  userParamsSchema,
} from "../validators/user.validators.js";

const router = Router();

router.use(authMiddleware);

/**
 * @openapi
 * /api/v1/users:
 *   get:
 *     tags: [Users]
 *     summary: List users with search, role filter, and pagination
 */
router.get("/", validate({ query: listUsersQuerySchema }), listUsers);

/**
 * @openapi
 * /api/v1/users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get user by id (admin only)
 */
router.get(
  "/:id",
  permissionMiddleware([UserRole.ADMIN]),
  validate({ params: userParamsSchema }),
  getUserById,
);

/**
 * @openapi
 * /api/v1/users:
 *   post:
 *     tags: [Users]
 *     summary: Create user (admin only)
 */
router.post(
  "/",
  permissionMiddleware([UserRole.ADMIN]),
  validate({ body: createUserBodySchema }),
  createUser,
);

/**
 * @openapi
 * /api/v1/users/{id}:
 *   patch:
 *     tags: [Users]
 *     summary: Update user (admin only)
 */
router.patch(
  "/:id",
  permissionMiddleware([UserRole.ADMIN]),
  validate({ params: userParamsSchema, body: updateUserBodySchema }),
  updateUser,
);

/**
 * @openapi
 * /api/v1/users/{id}:
 *   delete:
 *     tags: [Users]
 *     summary: Delete user (admin only)
 */
router.delete(
  "/:id",
  permissionMiddleware([UserRole.ADMIN]),
  validate({ params: userParamsSchema }),
  deleteUser,
);

export default router;
