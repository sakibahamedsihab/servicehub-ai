"use client";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(searchQuery.trim() ? `/services?category=${encodeURIComponent(searchQuery.trim())}` : "/services");
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <header style={{ background: "var(--cl-surface)", borderBottom: "1px solid var(--cl-border)" }}>
      {/* Claude copper accent strip */}
      <div style={{ height: "2px", background: "linear-gradient(90deg, #D97757 0%, #C47D52 50%, #B8956A 100%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top sub-bar */}
        <div
          className="flex items-center justify-between py-2 text-xs"
          style={{ borderBottom: "1px solid var(--cl-border)", color: "var(--cl-text-muted)" }}
        >
          <div className="flex items-center gap-5">
            <Link href="/services" className="hover:text-[var(--cl-accent)] transition-colors">Services</Link>
            <Link href="/register" className="hover:text-[var(--cl-accent)] transition-colors">For Vendors</Link>
            <Link href="/" className="hover:text-[var(--cl-accent)] transition-colors">Pricing</Link>
          </div>
          <span style={{ color: "var(--cl-text-subtle)" }}>ServiceHub v1.0</span>
        </div>

        {/* Main nav */}
        <div className="flex items-center justify-between py-4 gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex-shrink-0 text-xl font-bold tracking-tight select-none"
            style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}
          >
            Service<span style={{ color: "var(--cl-accent)" }}>Hub</span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="flex flex-grow max-w-xl" style={{ border: "1px solid var(--cl-border-strong)" }}>
            <input
              type="text"
              placeholder="Search services…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 text-sm"
              style={{ background: "var(--cl-warm-gray)", color: "var(--cl-text)", border: "none", outline: "none" }}
            />
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
              style={{ background: "var(--cl-text)", color: "white", border: "none", flexShrink: 0 }}
            >
              Search
            </button>
          </form>

          {/* Auth */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-xs font-semibold uppercase tracking-wider transition-colors"
                  style={{ color: "var(--cl-text-muted)" }}
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleSignOut}
                  className="text-xs font-semibold uppercase tracking-wider px-4 py-2 transition-colors cursor-pointer"
                  style={{ border: "1px solid var(--cl-border-strong)", color: "var(--cl-text)", background: "transparent" }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-xs font-semibold uppercase tracking-wider transition-colors"
                  style={{ color: "var(--cl-text-muted)" }}
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="text-xs font-semibold uppercase tracking-wider px-4 py-2 transition-colors"
                  style={{ background: "var(--cl-accent)", color: "white", border: "1px solid var(--cl-accent)" }}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
