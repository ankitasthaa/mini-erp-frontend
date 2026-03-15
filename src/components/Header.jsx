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
  onLoginIconChange,
  shouldShowBottomBorder = false,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  const [isLoginIconOpen, setIsLoginIconOpen] = useState(false);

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

  useEffect(() => {
    if (!onLoginIconChange) return;
    onLoginIconChange(isLoginIconOpen);
  }, [isLoginIconOpen, onLoginIconChange]);

  return (
    <header className="w-full bg-[#F8F8F8] text-[#6A9DA6] sticky top-0 z-40">
      <div
        className={`mx-auto flex h-20 w-full items-center px-6 sm:px-6 lg:px-8 justify-between ${
          shouldShowBottomBorder ? "border-b" : ""
        }`}
      >
        <div className="flex items-center gap-6">
          {shouldShowHamburgerIcon ? (
            <Menu
              isOpen={isMenuOpen}
              onToggle={() => setIsMenuOpen((v) => !v)}
              onClose={() => setIsMenuOpen(false)}
              onLogoClick={handleLogoClick}
              logoTo="/dashboard"
            />
          ) : null}
          {!shouldShowHamburgerIcon || !isMenuOpen ? (
            <Link
              to={shouldShowHamburgerIcon ? "/dashboard" : "/"}
              className="flex items-center gap-1 py-2"
              onClick={handleLogoClick}
            >
              <Database className="h-7 w-7" strokeWidth={2.5} />
              <span className="text-2xl font-bold">MINIERP</span>
            </Link>
          ) : null}
        </div>
        {shouldShowNavbar ? <Navbar /> : null}
        {shouldShowLoginIcon ? (
          <LoginIcon
            isOpen={isLoginIconOpen}
            onToggle={() => setIsLoginIconOpen((v) => !v)}
            onClose={() => setIsLoginIconOpen(true)}
            onLogoClick={handleLogoClick}
            logoTo="/dashboard"
          />
        ) : null}
      </div>
    </header>
  );
}
