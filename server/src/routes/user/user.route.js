import { Router } from "express";
import { getUserById, getUserResumes } from "#controller/user/user.controller";

const router = Router();

router.get("/data", getUserById);
router.get("/resumes", getUserResumes);

export default router;
