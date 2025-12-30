import NavbarDesktop from "@/components/header/navbar-desktop";
import { NavbarMobile } from "@/components/header/navbar-mobile";

export default function Navbar() {
  return (
    <nav>
      <NavbarDesktop />

      <NavbarMobile />
    </nav>
  );
}
