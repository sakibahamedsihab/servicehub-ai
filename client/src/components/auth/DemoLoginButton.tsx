"use client";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const DEMO_ACCOUNTS = [
  { role: "admin" as const, label: "Admin", email: "admin@servicehub.com", password: "password123" },
  { role: "vendor" as const, label: "Vendor", email: "vendor@servicehub.com", password: "password123" },
  { role: "customer" as const, label: "Customer", email: "sakib@customer.com", password: "password123" },
];

export default function DemoLoginButton() {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleDemoLogin = async (account: typeof DEMO_ACCOUNTS[number]) => {
    setLoading(account.role);
    try {
      const res = await authClient.signIn.email({
        email: account.email,
        password: account.password,
      });
      if (res.error) {
        alert(`Demo login failed: ${res.error.message}. Make sure the database is seeded.`);
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      alert("Demo login failed. Make sure the database is seeded.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div>
      <p className="cl-label mb-3">Quick demo access</p>
      <div className="flex gap-2">
        {DEMO_ACCOUNTS.map((acc) => (
          <button
            key={acc.role}
            disabled={loading !== null}
            onClick={() => handleDemoLogin(acc)}
            className="flex-1 text-xs font-semibold uppercase tracking-wider py-2 px-3 transition-colors cursor-pointer"
            style={{
              background: loading === acc.role ? "var(--cl-accent)" : "var(--cl-warm-gray)",
              color: loading === acc.role ? "white" : "var(--cl-text-muted)",
              border: "1px solid var(--cl-border)",
              opacity: loading !== null && loading !== acc.role ? 0.5 : 1,
            }}
          >
            {loading === acc.role ? "…" : acc.label}
          </button>
        ))}
      </div>
    </div>
  );
}
