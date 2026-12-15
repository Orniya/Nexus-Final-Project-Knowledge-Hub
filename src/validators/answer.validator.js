import { z } from "zod";

export const createAnswerSchema = z.object({
  content: z
    .string()
    .trim()
    .min(20, "Answer must contain at least 20 characters."),
});