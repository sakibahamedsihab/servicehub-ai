import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4 py-12">
      <div className="w-full max-w-md space-y-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-3xl shadow-xl">
        <div className="text-center space-y-2">
          <span className="text-4xl">🔑</span>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Welcome back to ServiceHub
          </h2>
          <p className="text-zinc-500 text-xs">
            Log in to manage appointments or book local professionals.
          </p>
        </div>

        <LoginForm />

        <div className="text-center text-xs text-zinc-500">
          New to ServiceHub?{" "}
          <Link href="/register" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
