import { Router } from "express";
import { getUserById } from "#controller/user/user.controller";
import { protectedRoute } from "#middleware/auth/auth.middleware";

const router = Router();

router.get("/data", protectedRoute, getUserById);

export default router;
