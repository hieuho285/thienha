"use client";

import { NAV_ITEMS } from "@/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavbarDesktop() {
  const pathname = usePathname();

  return (
    <div className="hidden items-center gap-8 text-sm font-semibold tracking-widest uppercase md:flex">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`transition-colors ${
            pathname === item.href
              ? "text-amber-400"
              : "text-slate-300 hover:text-amber-400"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
