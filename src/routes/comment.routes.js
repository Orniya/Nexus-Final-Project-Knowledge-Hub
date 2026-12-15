import express from "express";

import {
  createCommentController,
  getCommentsController,
  updateCommentController,
  deleteCommentController,
} from "../controllers/comment.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createCommentSchema,
  updateCommentSchema,
} from "../validators/comment.validator.js";

const router = express.Router();

// Comments on questions
router.post(
  "/questions/:questionId/comments",
  authenticate,
  validate(createCommentSchema),
  createCommentController
);

router.get(
  "/questions/:questionId/comments",
  getCommentsController
);

// Comments on answers
router.post(
  "/answers/:answerId/comments",
  authenticate,
  validate(createCommentSchema),
  createCommentController
);

router.get(
  "/answers/:answerId/comments",
  getCommentsController
);

// Update and delete comments
router.patch(
  "/comments/:commentId",
  authenticate,
  validate(updateCommentSchema),
  updateCommentController
);

router.delete(
  "/comments/:commentId",
  authenticate,
  deleteCommentController
);

export default router;