import { Router } from "express";
import { authRoutes } from "../../modules/auth/index.js";
import { ticketRoutes } from "../../modules/ticket/index.js";
import { userRoutes } from "../../modules/user/index.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/tickets", ticketRoutes);
router.use("/users", userRoutes);

export default router;
