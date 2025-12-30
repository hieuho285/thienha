"use client";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS } from "@/constants";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";

import { usePathname } from "next/navigation";
import { useState } from "react";

export function NavbarMobile() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="text-white md:hidden" asChild>
        <Button variant="ghost" className="size-7" size="icon">
          <Menu className="size-7" />
        </Button>
      </SheetTrigger>
      <SheetContent className="xs:w-3/4 xs:pl-6 w-4/5 border-0 bg-[#0a1128] py-15 pl-3 shadow-2xl shadow-amber-500/20 md:max-w-[320px]">
        {NAV_ITEMS.map((item) => (
          <Link
            href={item.href}
            key={item.label}
            onClick={() => setOpen(false)}
          >
            <SheetHeader className="xs">
              <SheetTitle>
                <div
                  className={`tracking-widest uppercase transition-colors ${
                    pathname === item.href
                      ? "text-amber-500"
                      : "text-white hover:text-amber-500"
                  }`}
                >
                  {item.label}
                </div>
              </SheetTitle>
            </SheetHeader>
          </Link>
        ))}
      </SheetContent>
    </Sheet>
  );
}
