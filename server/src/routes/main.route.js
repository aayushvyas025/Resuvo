import { Router } from "express";
import authRoutes from "#routes/auth/auth.route";
import userRoutes from "#routes/user/user.route";
import { protectedRoute } from "#middleware/auth/auth.middleware";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", protectedRoute, userRoutes);

export default router;
