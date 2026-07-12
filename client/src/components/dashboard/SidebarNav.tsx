"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SidebarNav({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname();

  return (
    <nav className="px-3 py-4 flex-grow space-y-1">
      <p className="cl-label px-2 mb-4">Navigation</p>
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center px-3 py-2 text-xs transition-colors ${
              isActive ? "font-bold" : "font-medium"
            }`}
            style={{
              color: isActive ? "var(--cl-text)" : "var(--cl-text-muted)",
              background: isActive ? "var(--cl-bg)" : "transparent",
              borderLeft: isActive ? "2px solid var(--cl-text)" : "2px solid transparent",
            }}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
