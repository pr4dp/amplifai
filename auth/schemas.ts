import { z } from "zod";

export const signUpSchema = z.object({
  name: z
    .string()
    .min(3)
    .max(100)
    .regex(
      /^[a-zA-Z\s'-]+$/,
      "Name can only contain letters, spaces, hyphens and apostrophes"
    ),
  email: z.string().email().max(255),
  password: z.string().min(6).max(128),
});

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
