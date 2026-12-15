import express from "express";
import {
  createAnswerController,
  getAnswersByQuestionIdController,
} from "../controllers/answer.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createAnswerSchema } from "../validators/answer.validator.js";

const router = express.Router();

// POST /api/questions/:questionId/answers
router.post(
  "/:questionId/answers",
  authenticate,
  validate(createAnswerSchema),
  createAnswerController
);

router.get(
  "/:questionId/answers",
  getAnswersByQuestionIdController
);

export default router;