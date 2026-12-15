import express from "express";

import {
  createTagController,
  getAllTagsController,
} from "../controllers/tag.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/authorize.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createTagSchema } from "../validators/tag.validator.js";
import { getQuestionsByTagController } from "../controllers/tag.controller.js";

const router = express.Router();

// Create a tag (Admin only)
router.post(
  "/",
  authenticate,
  authorize("ADMIN"),
  validate(createTagSchema),
  createTagController
);

// Retrieve all tags (Public)
router.get("/", getAllTagsController);
router.get(
  "/:tagId/questions",
  getQuestionsByTagController
);

export default router;