import { createAnswer } from "../services/answer.service.js";

export const createAnswerController = async (req, res, next) => {
  try {
    const answer = await createAnswer(
      req.params.questionId,
      req.user.userId,
      req.body.content
    );

    res.status(201).json({
      success: true,
      message: "Answer created successfully.",
      data: answer,
    });
  } catch (error) {
    next(error);
  }
};