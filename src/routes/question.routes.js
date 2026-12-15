import express from "express";
import {
  createQuestionController,
  getAllQuestionsController,
  getQuestionByIdController,
  updateQuestionController,
  deleteQuestionController,
} from "../controllers/question.controller.js";

import { validate, validateQuery} from "../middleware/validate.middleware.js";
import { authenticate } from "../middleware/auth.middleware.js";
import {
  createQuestionSchema,
  updateQuestionSchema,
  questionQuerySchema
} from "../validators/question.validator.js";

import { attachTagsController } from "../controllers/tag.controller.js";
import { attachTagsSchema } from "../validators/tag.validator.js";



const router = express.Router();

// POST /api/questions
router.post(
  "/",
  authenticate,
  validate(createQuestionSchema),
  createQuestionController
);

// GET /api/questions
router.get(
  "/",
  validateQuery(questionQuerySchema),
  getAllQuestionsController
);
// GET /api/questions/:id
router.get("/:id", getQuestionByIdController);

// PATCH /api/questions/:id
router.patch(
  "/:id",
  authenticate,
  validate(updateQuestionSchema),
  updateQuestionController
);

// DELETE /api/questions/:id
router.delete(
  "/:id",
  authenticate,
  deleteQuestionController
);

router.post(
  "/:questionId/tags",
  authenticate,
  validate(attachTagsSchema),
  attachTagsController
);
export default router;