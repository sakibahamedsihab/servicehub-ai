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
      const response = await authClient.signUp.email({
        email,
        password,
        name,
        role,
      } as any);

      if (response.error) {
        setError(response.error.message || "Failed to register");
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
          <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full text-sm rounded-lg border border-zinc-350 bg-zinc-50 px-3 py-2 text-zinc-950 focus:outline-none focus:border-zinc-900 focus:bg-white transition"
          />
        </div>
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
        <div>
          <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Register As</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as "user" | "vendor")}
            className="w-full text-sm rounded-lg border border-zinc-350 bg-zinc-50 px-3 py-2 text-zinc-950 focus:outline-none focus:border-zinc-900 focus:bg-white transition"
          >
            <option value="user">Customer</option>
            <option value="vendor">Vendor / Professional</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-2.5 rounded-lg text-sm transition uppercase tracking-wider cursor-pointer"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
