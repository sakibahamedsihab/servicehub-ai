import RegisterForm from "@/components/auth/RegisterForm";
import Link from "next/link";

export default function RegisterPage() {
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
            Create your account
          </h1>
          <p className="text-sm" style={{ color: "var(--cl-text-muted)" }}>
            Join as a customer or list your services as a vendor.
          </p>
        </div>

        {/* Form card */}
        <div style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}>
          <div className="p-8">
            <RegisterForm />
          </div>
          <div
            className="px-8 py-4 flex items-center justify-center"
            style={{ borderTop: "1px solid var(--cl-border)", background: "var(--cl-warm-gray)" }}
          >
            <p className="text-xs" style={{ color: "var(--cl-text-muted)" }}>
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold transition-colors hover:underline"
                style={{ color: "var(--cl-accent)" }}
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
