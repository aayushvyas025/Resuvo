import { Router } from "express";
import authRoutes from "#routes/auth/auth.route";
import userRoutes from "#routes/user/user.route";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);

export default router;
