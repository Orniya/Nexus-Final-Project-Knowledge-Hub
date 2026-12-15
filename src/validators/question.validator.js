import { z } from "zod";

export const createQuestionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must contain at least 5 characters.")
    .max(200, "Title cannot exceed 200 characters."),

  content: z
    .string()
    .trim()
    .min(20, "Question content must contain at least 20 characters."),
});