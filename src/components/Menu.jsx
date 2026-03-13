import { Database, MenuIcon } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Menu({ onToggle, isOpen, onClose, onLogoClick }) {
  const menuWidth = "max(15rem, 20vw)";

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div className="relative flex items-center justify-start text-[#608e97] ml-1 mr-10">
      <div className="flex items-center gap-2">
        <button type="button" onClick={onToggle} className="cursor-pointer">
          <MenuIcon />
        </button>
        {isOpen && (
          <>
            <aside
              className="fixed top-0 left-0 z-50 h-screen bg-white border-r"
              style={{ width: menuWidth }}
            >
              <div className="flex h-20 items-center gap-4 px-6 text-[#6A9DA6]">
                <button
                  type="button"
                  onClick={onToggle}
                  className="cursor-pointer"
                >
                  <MenuIcon />
                </button>
                <Link
                  to="/"
                  className="flex items-center gap-1 py-2"
                  onClick={onLogoClick}
                >
                  <Database className="h-7 w-7" strokeWidth={2.5} />
                  <span className="text-2xl font-bold">MINIERP</span>
                </Link>
              </div>
              {/* menu content */}
              <div className="px-6">
                <span>Products</span>
              </div>
            </aside>
          </>
        )}
      </div>
    </div>
  );
}
