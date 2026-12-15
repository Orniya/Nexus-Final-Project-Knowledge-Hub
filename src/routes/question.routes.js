import express from "express";
import {
  createQuestionController,
  getAllQuestionsController,
  getQuestionByIdController,
} from "../controllers/question.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { createQuestionSchema } from "../validators/question.validator.js";

const router = express.Router();

// POST /api/questions
router.post(
  "/",
  authenticate,
  validate(createQuestionSchema),
  createQuestionController
);

// GET /api/questions
router.get("/", getAllQuestionsController);
// GET /api/questions/:id
router.get("/:id", getQuestionByIdController);

export default router;