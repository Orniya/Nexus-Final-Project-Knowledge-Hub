import express from "express";
import {
  createAnswerController,
  getAnswersByQuestionIdController,
  updateAnswerController,
  deleteAnswerController,
  acceptAnswerController,
} from "../controllers/answer.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  createAnswerSchema,
  updateAnswerSchema,
} from "../validators/answer.validator.js";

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

router.patch(
  "/:questionId/answers/:answerId",
  authenticate,
  validate(updateAnswerSchema),
  updateAnswerController
);

router.delete(
  "/:questionId/answers/:answerId",
  authenticate,
  deleteAnswerController
);

router.patch(
  "/:questionId/answers/:answerId/accept",
  authenticate,
  acceptAnswerController
);

export default router;