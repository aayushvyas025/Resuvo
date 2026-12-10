import { Router } from "express";
import {
  enhanceJobDescription,
  enhanceProfessionalSummary,
  enhanceUploadResume,
} from "#controller/resume-enhance/resumeEnhance.controller";

const router = Router();

router.post("/professional-summary", enhanceProfessionalSummary);
router.post("/job-description", enhanceJobDescription);
router.post("/upload", enhanceUploadResume);

export default router;
