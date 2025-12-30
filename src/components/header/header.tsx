"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import HeaderLogo from "@/components/header/header-logo";
import Navbar from "@/components/header/navbar";
import { Wrapper } from "@/components/wrapper";
import { cn } from "@/lib/utils";

export default function Header() {
  const { isIntersecting: isOnTop } = useIntersectionObserver();

  return (
    <header
      className={cn(
        "fixed z-50 w-full py-5 transition-all duration-500",
        !isOnTop
          ? "border-b border-amber-500/20 bg-[#0a1128]/90 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <Wrapper className="flex flex-row items-center justify-between">
        <HeaderLogo />
        <Navbar />
      </Wrapper>
    </header>
  );
}
