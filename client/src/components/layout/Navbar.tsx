"use client";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/services?category=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push("/services");
    }
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <header className="w-full bg-white border-b border-zinc-200">
      {/* 1. Thin top gradient bar */}
      <div className="h-1.5 bg-gradient-to-r from-red-500 via-pink-500 via-fuchsia-600 to-amber-500 w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2. Top Sub-navigation row */}
        <div className="flex justify-between items-center py-2 border-b border-zinc-100 text-[12px] text-zinc-600">
          <div className="flex items-center gap-6">
            <span className="cursor-pointer text-sm" title="Toggle dark mode">⚡</span>
            <Link href="/" className="hover:text-red-650 transition">Pro</Link>
            <Link href="/" className="hover:text-red-650 transition">Teams</Link>
            <Link href="/" className="hover:text-red-650 transition">Pricing</Link>
            <Link href="/" className="hover:text-red-650 transition">Documentation</Link>
          </div>
          <div>
            <span className="text-zinc-400 font-medium">ServiceRegistry v1.0.0</span>
          </div>
        </div>

        {/* 3. Main header navigation row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between py-5 gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center font-black text-3xl tracking-tighter text-zinc-900 select-none">
            servicehub
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="flex flex-grow max-w-2xl border border-zinc-300 overflow-hidden shadow-sm">
            <div className="flex items-center bg-zinc-50 pl-3 text-zinc-400">
              🔍
            </div>
            <input
              type="text"
              placeholder="Search services (e.g. Home Cleaning, Appliance Repair)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-50 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-6 py-2 text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* User Auth actions */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-zinc-900 hover:text-red-650 font-bold text-xs uppercase tracking-wider transition"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleSignOut}
                  className="border border-zinc-300 text-zinc-900 font-bold px-4 py-2 text-xs uppercase tracking-wider hover:bg-zinc-50 transition cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/register"
                  className="border border-zinc-300 text-zinc-900 font-bold px-5 py-2.5 text-xs uppercase tracking-wider hover:bg-zinc-50 transition"
                >
                  Sign Up
                </Link>
                <Link
                  href="/login"
                  className="text-zinc-900 hover:text-red-650 font-bold text-xs uppercase tracking-wider transition"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
