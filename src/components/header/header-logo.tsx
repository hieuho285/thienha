import { Scale, Star } from "lucide-react";
import Link from "next/link";

export default function HeaderLogo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tighter text-white uppercase transition-opacity hover:opacity-80 sm:text-xl md:text-2xl"
    >
      <div className="relative">
        <Scale className="h-7 w-7 text-amber-500 sm:h-8 sm:w-8 md:h-9 md:w-9" />
        <Star className="absolute -top-1 -right-1 h-2 w-2 animate-pulse text-amber-200 sm:h-2.5 sm:w-2.5 md:h-2.75 md:w-2.75" />
      </div>
      Thiên Hà
    </Link>
  );
}
