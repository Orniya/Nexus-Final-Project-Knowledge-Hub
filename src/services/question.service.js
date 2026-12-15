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