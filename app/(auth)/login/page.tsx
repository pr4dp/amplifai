import Image from "next/image";
import Link from "next/link";
import LoginForm from "@/components/login-form";

export default function Login() {
  return (
    <div className="flex pb-8 lg:h-screen lg:pb-0">
      <div className="flex w-full items-center justify-center lg:w-1/2">
        <div className="w-full max-w-md px-4">
          <div className="text-center">
            <div className="mt-6 text-3xl font-bold">Welcome Back</div>
            <div className="text-muted-foreground mt-2 text-sm">
              Please Sign in to your account
            </div>
          </div>
          <LoginForm />
          <div className="mt-2">
            <div className=" text-center text-sm">
              Don't have an account? <Link href="#">Sign Up</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden w-1/2 bg-gray-100 lg:block">
        <Image
          width={0}
          height={0}
          sizes="100vw"
          className="h-full w-full object-cover"
          alt="image"
          src="https://shadcnuikit.com/images/extra/image4.jpg"
        />
      </div>
    </div>
  );
}
