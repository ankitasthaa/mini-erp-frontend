import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import { useState } from "react";

export default function AdminLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        shouldShowNavbar={false}
        shouldShowLoginIcon
        shouldShowHamburgerIcon
        shouldShowBottomBorder
        onMenuChange={setIsMenuOpen}
      />
      <main
        className="flex-1 transition-[margin-left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ marginLeft: isMenuOpen ? "max(15rem, 20vw)" : 0 }}
      >
        <Outlet context={{ isMenuOpen }} />
      </main>
    </div>
  );
}
