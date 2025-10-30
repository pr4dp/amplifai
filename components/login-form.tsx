"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { signInSchema } from "@/auth/schemas";
import { signIn } from "@/auth/actions";

export default function LoginForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
    mode: "onChange",
  });

  const onSubmit = async (data: z.infer<typeof signInSchema>) => {
    // Prevent multiple submissions
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const result = await signIn(data);

      if (!result.success) {
        if (result.field) {
          // Set field error and focus
          form.setError(result.field as "email" | "password", {
            type: "manual",
            message: result.error,
          });
        } else {
          setError(result.error);
          setIsSubmitting(false);
        }
        return;
      }

      // Success: navigate to dashboard
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unexpected error occurred";
      console.error("Login error:", error);
      setError(errorMessage);
      setIsSubmitting(false);
    }
  };

  // Form errors for cleaner access
  const emailError = form.formState.errors.email;
  const passwordError = form.formState.errors.password;

  return (
    <div className="mt-8 ">
      <div className="space-y-4">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <Card className="w-full mb-0 pb-0 border-0 shadow-none">
              <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                  Enter your email below to login to your account.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="email">
                        Business Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="email"
                          type="email"
                          placeholder="guest@gmail.com"
                          disabled={isSubmitting}
                          autoComplete="email"
                          aria-invalid={!!emailError}
                          aria-describedby={
                            emailError ? "email-error" : undefined
                          }
                          {...field}
                        />
                      </FormControl>
                      <FormMessage id="email-error" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="password">Password</FormLabel>
                      <FormControl>
                        <Input
                          id="password"
                          type="password"
                          placeholder="Enter your password"
                          disabled={isSubmitting}
                          autoComplete="current-password"
                          aria-invalid={!!passwordError}
                          aria-describedby={
                            passwordError ? "password-error" : undefined
                          }
                          {...field}
                        />
                      </FormControl>
                      <FormMessage id="password-error" />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end">Forgot Password?</div>

                {/* Error Alert */}
                {error && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    aria-atomic="true"
                    className="text-red-500 text-sm p-2 bg-red-50 rounded-md border border-red-200"
                  >
                    {error}
                  </div>
                )}
              </CardContent>

              <CardFooter>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </Form>
      </div>
    </div>
  );
}
