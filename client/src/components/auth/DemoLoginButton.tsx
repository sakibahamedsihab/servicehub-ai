"use client";
import { authClient } from "@/lib/auth-client.js";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DemoLoginButton() {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleDemoLogin = async (role: "admin" | "vendor" | "customer") => {
    setLoading(role);
    const email = `${role}@servicehub.com`;
    const password = `${role.charAt(0).toUpperCase() + role.slice(1)}@123`;

    try {
      await authClient.signIn.email({
        email,
        password,
      });
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Demo login failed:", error);
      alert("Demo login failed. Make sure the database is seeded.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex flex-col gap-2 p-4 bg-zinc-100 rounded-lg dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
      <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Quick Demo Logins</p>
      <div className="flex flex-wrap gap-2">
        <button
          disabled={loading !== null}
          onClick={() => handleDemoLogin("admin")}
          className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded text-xs font-medium transition"
        >
          {loading === "admin" ? "Logging in..." : "Demo Admin"}
        </button>
        <button
          disabled={loading !== null}
          onClick={() => handleDemoLogin("vendor")}
          className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded text-xs font-medium transition"
        >
          {loading === "vendor" ? "Logging in..." : "Demo Vendor"}
        </button>
        <button
          disabled={loading !== null}
          onClick={() => handleDemoLogin("customer")}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-medium transition"
        >
          {loading === "customer" ? "Logging in..." : "Demo Customer"}
        </button>
      </div>
    </div>
  );
}
