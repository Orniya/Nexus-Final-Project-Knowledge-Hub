import prisma from "../config/prisma.js";

export const createQuestion = async ({ title, content, authorId }) => {
  const question = await prisma.question.create({
    data: {
      title,
      content,
      authorId,
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  return question;
};


export const getAllQuestions = async () => {
  const questions = await prisma.question.findMany({
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return questions;
};

export const getQuestionById = async (questionId) => {
  const id = Number(questionId);

  // Validate the question ID
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid question ID.");
    error.statusCode = 400;
    throw error;
  }

  const question = await prisma.question.findUnique({
    where: {
      id,
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
      answers: true,
      tags: true,
    },
  });

  if (!question) {
    const error = new Error("Question not found.");
    error.statusCode = 404;
    throw error;
  }

  return question;
};