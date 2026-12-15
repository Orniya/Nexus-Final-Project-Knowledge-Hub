import prisma from "../config/prisma.js";

export const createAnswer = async (questionId, authorId, content) => {
  const id = Number(questionId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid question ID.");
    error.statusCode = 400;
    throw error;
  }

  const question = await prisma.question.findUnique({
    where: { id },
  });

  if (!question) {
    const error = new Error("Question not found.");
    error.statusCode = 404;
    throw error;
  }

  const answer = await prisma.answer.create({
    data: {
      content,
      authorId,
      questionId: id,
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

  return answer;
};

export const getAnswersByQuestionId = async (questionId) => {
  const id = Number(questionId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid question ID.");
    error.statusCode = 400;
    throw error;
  }

  const question = await prisma.question.findUnique({
    where: { id },
  });

  if (!question) {
    const error = new Error("Question not found.");
    error.statusCode = 404;
    throw error;
  }

  const answers = await prisma.answer.findMany({
    where: { questionId: id },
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

  return answers;
};
export const updateAnswer = async (answerId, authorId, content) => {
  const id = Number(answerId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid answer ID.");
    error.statusCode = 400;
    throw error;
  }

  const answer = await prisma.answer.findUnique({
    where: { id },
  });

  if (!answer) {
    const error = new Error("Answer not found.");
    error.statusCode = 404;
    throw error;
  }

  if (answer.authorId !== authorId) {
    const error = new Error("You can only update your own answers.");
    error.statusCode = 403;
    throw error;
  }

  const updatedAnswer = await prisma.answer.update({
    where: { id },
    data: { content },
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  return updatedAnswer;
};

export const deleteAnswer = async (answerId, authorId) => {
  const id = Number(answerId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid answer ID.");
    error.statusCode = 400;
    throw error;
  }

  const answer = await prisma.answer.findUnique({
    where: { id },
  });

  if (!answer) {
    const error = new Error("Answer not found.");
    error.statusCode = 404;
    throw error;
  }

  if (answer.authorId !== authorId) {
    const error = new Error("You can only delete your own answers.");
    error.statusCode = 403;
    throw error;
  }

  await prisma.$transaction([
    prisma.comment.deleteMany({
      where: { answerId: id },
    }),
    prisma.answerVote.deleteMany({
      where: { answerId: id },
    }),
    prisma.answer.delete({
      where: { id },
    }),
  ]);

  return answer;
};