"use server";
import { z } from "zod";
import { signInSchema, signUpSchema } from "./schemas";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { Users } from "@/db/schema";
import { db } from "@/db";
import { hash } from "bcryptjs";
import { comparePasswords } from "./passwordHasher";
import { createUserSession } from "./session";

// Define a proper error result type
type SignUpResult =
  | { success: true }
  | { success: false; error: string; field?: string };

type SignInResult =
  | { success: true }
  | { success: false; error: string; field?: string };

export async function signUp(
  unsafeData: z.infer<typeof signUpSchema>
): Promise<SignUpResult> {
  try {
    const {
      success,
      data,
      error: validationError,
    } = signUpSchema.safeParse(unsafeData);

    if (!success && validationError) {
      const firstError = validationError.issues[0];
      return {
        success: false,
        error: firstError.message,
        field: firstError.path.join("."),
      };
    }

    const existingUser = await db.query.Users.findFirst({
      where: eq(Users.email, data.email),
    });

    // if user is already availabe throw error
    if (existingUser !== undefined) {
      return {
        success: false,
        error: "Account already exists with this email",
      };
    }

    // Ensure data exists before using it
    if (!data) {
      return {
        success: false,
        error: "Invalid data provided.",
      };
    }

    // Sanitize and normalize input
    const normalizedEmail = data.email.toLowerCase().trim();
    const sanitizedName = data.name.trim().replace(/[<>]/g, ""); // Basic XSS prevention

    try {
      // Use 12 rounds for better security
      const hashedPassword = await hash(data.password, 12);

      await db.insert(Users).values({
        name: sanitizedName,
        email: normalizedEmail,
        password: hashedPassword,
      });

      return { success: true };
    } catch (dbError: unknown) {
      // Type-safe error handling
      if (dbError && typeof dbError === "object" && "code" in dbError) {
        const pgError = dbError as { code: string; constraint?: string };
        if (pgError.code === "23505" || pgError.constraint?.includes("email")) {
          // Generic message to prevent email enumeration
          return {
            success: false,
            error: "Unable to create account. Please try a different email.",
          };
        }
      }
      throw dbError;
    }
  } catch (error) {
    // Log securely without exposing details to client
    if (process.env.NODE_ENV === "development") {
      console.error("Sign up error:", error);
    }
    return {
      success: false,
      error: "An unexpected error occurred. Please try again later.",
    };
  }
}

export async function signIn(
  unsafeData: z.infer<typeof signInSchema>
): Promise<SignInResult> {
  try {
    const {
      success,
      data,
      error: validationError,
    } = signInSchema.safeParse(unsafeData);
    if (!success && validationError) {
      const firstError = validationError.issues[0];
      return {
        success: false,
        error: firstError.message,
        field: firstError.path.join("."),
      };
    }

    const user = await db.query.Users.findFirst({
      where: eq(Users.email, data.email),
    });

    if (!user) {
      return { success: false, error: "Not a valid user." };
    }

    const isCorrectPassword = await comparePasswords({
      hashedPassword: user.password,
      password: data.password,
    });

    if (!isCorrectPassword) {
      return { success: false, error: "Password is incorrect" };
    }
    await createUserSession(
      { id: user.id.toString(), role: user.role },
      await cookies()
    );

    return { success: true };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      error: "An unexpected error occurred. Please try again later.",
    };
  }
}
