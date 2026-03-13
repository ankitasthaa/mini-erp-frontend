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
        onMenuChange={setIsMenuOpen}
      />
      <main
        className="flex-1 pt-12 transition-[margin] duration-200"
        style={{ marginLeft: isMenuOpen ? "max(15rem, 20vw)" : 0 }}
      >
        <Outlet />
      </main>
    </div>
  );
}
