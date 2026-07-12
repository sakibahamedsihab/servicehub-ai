"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import DemoLoginButton from "./DemoLoginButton";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await authClient.signIn.email({
        email,
        password,
      });
      if (response.error) {
        setError(response.error.message || "Failed to sign in");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: any) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="p-3 bg-red-100 border border-red-200 text-red-650 text-xs rounded-lg font-semibold">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full text-sm rounded-lg border border-zinc-350 bg-zinc-50 px-3 py-2 text-zinc-950 focus:outline-none focus:border-zinc-900 focus:bg-white transition"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full text-sm rounded-lg border border-zinc-350 bg-zinc-50 px-3 py-2 text-zinc-950 focus:outline-none focus:border-zinc-900 focus:bg-white transition"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-2.5 rounded-lg text-sm transition uppercase tracking-wider cursor-pointer"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
      
      <div className="pt-2 border-t border-zinc-100">
        <DemoLoginButton />
      </div>
    </div>
  );
}
