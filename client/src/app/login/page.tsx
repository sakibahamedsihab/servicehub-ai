import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div
      className="flex-grow flex items-center justify-center px-4 py-16"
      style={{ background: "var(--cl-bg)" }}
    >
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--cl-accent)" }}>
            ServiceHub
          </p>
          <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}>
            Welcome back
          </h1>
          <p className="text-sm" style={{ color: "var(--cl-text-muted)" }}>
            Sign in to manage your appointments and bookings.
          </p>
        </div>

        {/* Form card */}
        <div style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}>
          <div className="p-8">
            <LoginForm />
          </div>
          <div
            className="px-8 py-4 flex items-center justify-center"
            style={{ borderTop: "1px solid var(--cl-border)", background: "var(--cl-warm-gray)" }}
          >
            <p className="text-xs" style={{ color: "var(--cl-text-muted)" }}>
              New to ServiceHub?{" "}
              <Link
                href="/register"
                className="font-semibold transition-colors hover:underline"
                style={{ color: "var(--cl-accent)" }}
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
