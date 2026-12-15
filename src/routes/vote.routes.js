import express from "express";

import {
  voteOnQuestionController,
  voteOnAnswerController,
  getQuestionVoteCountsController,
  getAnswerVoteCountsController,
} from "../controllers/vote.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { voteSchema } from "../validators/vote.validator.js";

const router = express.Router();

// Question voting
router.post(
  "/questions/:questionId/vote",
  authenticate,
  validate(voteSchema),
  voteOnQuestionController
);

router.get(
  "/questions/:questionId/votes",
  getQuestionVoteCountsController
);

// Answer voting
router.post(
  "/answers/:answerId/vote",
  authenticate,
  validate(voteSchema),
  voteOnAnswerController
);

router.get(
  "/answers/:answerId/votes",
  getAnswerVoteCountsController
);

export default router;