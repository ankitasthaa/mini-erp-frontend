import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header
        shouldShowNavbar={false}
        shouldShowLoginIcon={false}
        shouldShowHamburgerIcon={false}
      />
      <main className="flex-1 pt-13">
        <Outlet />
      </main>
    </div>
  );
}
