import express from "express";

import {
  getUserProfileController,
  getUserQuestionsController,
  getUserAnswersController,
} from "../controllers/user.controller.js";

const router = express.Router();

// GET /api/users/:userId
router.get("/:userId", getUserProfileController);

// GET /api/users/:userId/questions
router.get("/:userId/questions", getUserQuestionsController);

// GET /api/users/:userId/answers
router.get("/:userId/answers", getUserAnswersController);

export default router;