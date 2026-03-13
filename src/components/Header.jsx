import { Database } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import LoginIcon from "./LoginIcon";
import Menu from "./Menu";
import { useEffect, useState } from "react";

export default function Header({
  shouldShowNavbar = true,
  shouldShowLoginIcon = true,
  shouldShowHamburgerIcon = true,
  onMenuChange,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  const { pathname } = useLocation();

  const handleLogoClick = (event) => {
    if (pathname !== "/") {
      return;
    }

    event.preventDefault();
    const heroSection = document.getElementById("hero");

    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!onMenuChange) return;
    onMenuChange(isMenuOpen);
  }, [isMenuOpen, onMenuChange]);

  return (
    <header className="w-full bg-[#F8F8F8] text-[#6A9DA6] sticky top-0 z-40">
      <div className="mx-auto flex h-20 w-full items-center px-6 sm:px-6 lg:px-8 justify-between">
        {shouldShowHamburgerIcon ? (
          <Menu
            isOpen={isMenuOpen}
            onToggle={() => setIsMenuOpen((v) => !v)}
            onClose={() => setIsMenuOpen(false)}
            onLogoClick={handleLogoClick}
          />
        ) : null}
        {!shouldShowHamburgerIcon ? (
          <Link
            to="/"
            className="flex items-center gap-1 py-2"
            onClick={handleLogoClick}
          >
            <Database className="h-7 w-7" strokeWidth={2.5} />
            <span className="text-2xl font-bold">MINIERP</span>
          </Link>
        ) : null}
        {shouldShowNavbar ? <Navbar /> : null}
        {shouldShowLoginIcon ? <LoginIcon /> : null}
      </div>
    </header>
  );
}
