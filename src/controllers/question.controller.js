import { createQuestion } from "../services/question.service.js";

export const createQuestionController = async (req, res, next) => {
  try {
    const question = await createQuestion({
      ...req.body,
      authorId: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Question created successfully.",
      data: question,
    });
  } catch (error) {
    next(error);
  }
};