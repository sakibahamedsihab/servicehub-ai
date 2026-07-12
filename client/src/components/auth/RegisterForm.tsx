"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "vendor">("user");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Step 1: sign up without role (Better Auth admin plugin blocks client-set roles)
      const response = await authClient.signUp.email({ email, password, name });

      if (response.error) {
        setError(response.error.message || "Failed to register.");
        return;
      }

      // Step 2: if vendor was selected, set role via secure server-side API route
      if (role === "vendor") {
        const roleRes = await fetch("/api/set-role", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role: "vendor" }),
        });

        if (!roleRes.ok) {
          // Role setting failed — still redirect but warn
          console.warn("Could not set vendor role. Defaulting to customer.");
        }
      }

      router.push("/dashboard");
      router.refresh();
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
          style={{ background: "#FEF2F0", border: "1px solid #F5C5BC", color: "#C0392B" }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="cl-label">Full name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Jane Smith"
            className="cl-input"
          />
        </div>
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
            placeholder="Min. 8 characters"
            className="cl-input"
          />
        </div>
        <div>
          <label className="cl-label">Account type</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as "user" | "vendor")}
            className="cl-input"
          >
            <option value="user">Customer — Book services</option>
            <option value="vendor">Vendor — List my services</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="cl-btn-primary w-full text-center"
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          {loading ? "Creating account…" : "Create Account"}
        </button>
      </form>
    </div>
  );
}
