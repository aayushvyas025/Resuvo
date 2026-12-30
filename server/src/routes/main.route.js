import { Router } from "express";
import authRoutes from "#routes/auth/auth.route";
import userRoutes from "#routes/user/user.route";
import resumeRoutes from "#routes/resume/resume.route";
import aiEnhanceRoutes from "#routes/ai_enhance/resumeEnhance.route";
import { protectedRoute } from "#middleware/auth/auth.middleware";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", protectedRoute, userRoutes);
router.use("/resumes", protectedRoute, resumeRoutes);
router.use("/enhance/resume", protectedRoute, aiEnhanceRoutes);

export default router;
