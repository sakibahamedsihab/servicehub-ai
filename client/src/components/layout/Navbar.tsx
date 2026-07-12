"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-zinc-200 dark:bg-zinc-950 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex-shrink-0 flex items-center font-bold text-xl text-indigo-600 dark:text-indigo-400">
              ServiceHub
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link href="/" className="text-zinc-900 dark:text-zinc-100 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Home
              </Link>
              <Link href="/services" className="text-zinc-500 hover:text-zinc-700 dark:text-zinc-300 dark:hover:text-zinc-100 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Services
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="text-zinc-500 hover:text-zinc-700 dark:text-zinc-300 dark:hover:text-zinc-100 text-sm font-medium">
              Login
            </Link>
            <Link href="/register" className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-md text-sm font-medium">
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
