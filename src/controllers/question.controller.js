import {
  createQuestion,
  getAllQuestions,
} from "../services/question.service.js";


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

export const getAllQuestionsController = async (req, res, next) => {
  try {
    const questions = await getAllQuestions();

    return res.status(200).json({
      success: true,
      message: "Questions retrieved successfully.",
      count: questions.length,
      data: questions,
    });
  } catch (error) {
    next(error);
  }
};