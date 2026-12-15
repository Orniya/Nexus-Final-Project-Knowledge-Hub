import express from "express";
import { createQuestionController } from "../controllers/question.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createQuestionSchema } from "../validators/question.validator.js";

const router = express.Router();

// POST /api/questions
router.post(
  "/",
  authenticate,
  validate(createQuestionSchema),
  createQuestionController
);

export default router;