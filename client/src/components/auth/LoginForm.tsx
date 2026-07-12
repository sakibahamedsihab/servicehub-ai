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
      const response = await authClient.signIn.email({ email, password });
      if (response.error) {
        setError(response.error.message || "Failed to sign in.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {error && (
        <div
          className="px-4 py-3 text-xs font-medium"
          style={{
            background: "#FEF2F0",
            border: "1px solid #F5C5BC",
            color: "#C0392B",
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="cl-label">Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className="cl-input"
          />
        </div>
        <div>
          <label className="cl-label">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            className="cl-input"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="cl-btn-primary w-full text-center"
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>

      <div style={{ borderTop: "1px solid var(--cl-border)", paddingTop: "1.25rem" }}>
        <DemoLoginButton />
      </div>
    </div>
  );
}
