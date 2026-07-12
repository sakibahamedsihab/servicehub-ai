"use client";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DemoLoginButton() {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleDemoLogin = async (role: "admin" | "vendor" | "customer") => {
    setLoading(role);
    // Note: for customer, the seeded email is sakib@customer.com
    const email = role === "customer" ? "sakib@customer.com" : `${role}@servicehub.com`;
    const password = `${role.charAt(0).toUpperCase() + role.slice(1)}@123`;

    try {
      await authClient.signIn.email({
        email,
        password: "password123", // the seeded password for all users in mock seed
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
    <div className="flex flex-col gap-3 p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
      <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Quick Demo Login Shortcuts</p>
      <div className="flex flex-wrap gap-2">
        <button
          disabled={loading !== null}
          onClick={() => handleDemoLogin("admin")}
          className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
        >
          {loading === "admin" ? "..." : "Admin"}
        </button>
        <button
          disabled={loading !== null}
          onClick={() => handleDemoLogin("vendor")}
          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
        >
          {loading === "vendor" ? "..." : "Vendor"}
        </button>
        <button
          disabled={loading !== null}
          onClick={() => handleDemoLogin("customer")}
          className="px-3 py-1.5 border border-zinc-300 text-zinc-900 bg-white hover:bg-zinc-50 rounded-lg text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
        >
          {loading === "customer" ? "..." : "Customer"}
        </button>
      </div>
    </div>
  );
}
