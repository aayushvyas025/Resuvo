import { Router } from "express";
import {
  createResume,
  deleteResume,
  getPublicResumeById,
  getResumeById,
  updateResume,
} from "#controller/resume/resume.controller";
import upload from "#config/multer/multer.config";

const router = Router();

router.post("/create", createResume);
router.put("/update/:id", upload.single("image"), updateResume);
router.delete("/delete/:id", deleteResume);
router.get("/:id", getResumeById);
router.get("/public/:id", getPublicResumeById);

export default router;
